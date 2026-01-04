import React, { useEffect, useMemo, useRef } from "react";
import { fetchValorantContent } from "@/lib/api";
import { getMapDefinitionFromMatch, type MapDef } from "@/utils/valorantMapDefinitions";

type Points = { kills: number[][]; deaths: number[][] };
type Segment = {
	x1: number; y1: number; // killer
	x2: number; y2: number; // victim
	isKill: boolean;
	killerPuuid?: string;
	victimPuuid?: string;
	abilitySlot?: "Ability1" | "Ability2" | "Grenade" | "Ultimate" | string | undefined;
};
type Character = {
	id?: string;
	displayIcon?: string;
	displayIconSmall?: string;
	abilities?: Array<{ slot?: string; displayIcon?: string }>;
};

const SCATTER_SIZE = 3; // px

function world_to_norm_swap(x: number, y: number, md: MapDef): [number, number] {
	const nx = y * md.xMultiplier + md.xScalarToAdd;
	const ny = x * md.yMultiplier + md.yScalarToAdd;
	return [nx, ny];
}

async function loadImageElement(src: string): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = reject;
		img.src = src;
	});
}
const imageCache = new Map<string, HTMLImageElement>();
async function getImageCached(url: string): Promise<HTMLImageElement | null> {
	if (!url) return null;
	const key = url.toLowerCase();
	const cached = imageCache.get(key);
	if (cached) return cached;
	try {
		const img = await loadImageElement(url);
		imageCache.set(key, img);
		return img;
	} catch (_) {
		return null;
	}
}
function agentIconUrl(agentId?: string | null, byId?: Record<string, Character>): string | null {
	if (!agentId) return null;
	const key = String(agentId).toLowerCase();
	const char = byId?.[key];
	const direct = char?.displayIconSmall || char?.displayIcon;
	if (direct) return direct;
	// Fallback to valorant-media CDN
	return `https://media.valorant-api.com/agents/${agentId}/displayicon.png`;
}
function abilityIconUrl(agentId?: string | null, slot?: string, byId?: Record<string, Character>): string | null {
	if (!agentId || !slot) return null;
	const key = String(agentId).toLowerCase();
	const char = byId?.[key];
	const abilities = Array.isArray(char?.abilities) ? char!.abilities! : [];
	const found = abilities.find(a => String(a?.slot || '').toLowerCase() === String(slot).toLowerCase());
	return found?.displayIcon || null;
}

function collect_points_player(
	matchObj: any,
	puuid: string,
	md: MapDef,
	opts: { showKills: boolean; showDeaths: boolean; rounds?: Set<number> }
): { pts: Points; segments: Segment[] } {
	const pts: Points = { kills: [], deaths: [] };
	const segments: Segment[] = [];
	const rounds = matchObj?.roundResults || matchObj?.matchData?.roundResults || [];
	const normalizeRoundNumber = (rd: any): number => {
		if (typeof rd?.roundNumber === "number") return rd.roundNumber; // assumed 1-based
		if (typeof rd?.roundNum === "number") return rd.roundNum + 1; // 0-based -> 1-based
		if (typeof rd?.roundIndex === "number") return rd.roundIndex + 1; // 0-based -> 1-based
		// string fallbacks
		if (rd?.roundNumber != null) {
			const v = Number(rd.roundNumber);
			if (Number.isFinite(v)) return v;
		}
		if (rd?.roundNum != null) {
			const v = Number(rd.roundNum);
			if (Number.isFinite(v)) return v + 1;
		}
		if (rd?.roundIndex != null) {
			const v = Number(rd.roundIndex);
			if (Number.isFinite(v)) return v + 1;
		}
		return NaN;
	};
	for (const rd of rounds) {
		const rn = normalizeRoundNumber(rd);
		if (opts?.rounds && opts.rounds.size > 0) {
			if (!opts.rounds.has(rn)) continue;
		}
		for (const ps of rd?.playerStats || []) {
			for (const k of ps?.kills || []) {
				// Player kills
				if (opts.showKills && k?.killer === puuid) {
					let killerLoc: any = k?.killerLocation || null;
					if (!killerLoc && Array.isArray(k?.playerLocations)) {
						const found = k.playerLocations.find((pl: any) => pl?.puuid === puuid);
						killerLoc = found?.location || null;
					}
					const victimLoc: any = k?.victimLocation || null;
					if (killerLoc && Number.isFinite(killerLoc.x) && Number.isFinite(killerLoc.y)) {
						const [nx, ny] = world_to_norm_swap(killerLoc.x, killerLoc.y, md);
						pts.kills.push([nx, ny]);
					}
					if (killerLoc && victimLoc && Number.isFinite(killerLoc.x) && Number.isFinite(killerLoc.y) && Number.isFinite(victimLoc.x) && Number.isFinite(victimLoc.y)) {
						const [kx, ky] = world_to_norm_swap(killerLoc.x, killerLoc.y, md);
						const [vx, vy] = world_to_norm_swap(victimLoc.x, victimLoc.y, md);
						const abilityType = String(k?.finishingDamage?.damageType || '');
						const abilitySlot = abilityType.toLowerCase().includes('ability') ? (k?.finishingDamage?.damageItem || undefined) : undefined;
						segments.push({ x1: kx, y1: ky, x2: vx, y2: vy, isKill: true, killerPuuid: k.killer, victimPuuid: k.victim, abilitySlot });
					}
				}
				// Player deaths
				if (opts.showDeaths && k?.victim === puuid) {
					const victimLoc: any = k?.victimLocation || null;
					let killerLoc: any = k?.killerLocation || null;
					if (!killerLoc && Array.isArray(k?.playerLocations)) {
						const foundK = k.playerLocations.find((pl: any) => pl?.puuid === k?.killer);
						killerLoc = foundK?.location || null;
					}
					if (victimLoc && Number.isFinite(victimLoc.x) && Number.isFinite(victimLoc.y)) {
						const [nx, ny] = world_to_norm_swap(victimLoc.x, victimLoc.y, md);
						pts.deaths.push([nx, ny]);
					}
					if (victimLoc && killerLoc && Number.isFinite(killerLoc.x) && Number.isFinite(killerLoc.y) && Number.isFinite(victimLoc.x) && Number.isFinite(victimLoc.y)) {
						const [kx, ky] = world_to_norm_swap(killerLoc.x, killerLoc.y, md);
						const [vx, vy] = world_to_norm_swap(victimLoc.x, victimLoc.y, md);
						const abilityType = String(k?.finishingDamage?.damageType || '');
						const abilitySlot = abilityType.toLowerCase().includes('ability') ? (k?.finishingDamage?.damageItem || undefined) : undefined;
						segments.push({ x1: kx, y1: ky, x2: vx, y2: vy, isKill: false, killerPuuid: k.killer, victimPuuid: k.victim, abilitySlot });
					}
				}
			}
		}
	}
	return { pts, segments };
}

function plot_callouts(ctx: CanvasRenderingContext2D, w: number, h: number, md: MapDef, showLabels: boolean = true) {
	if (!md.callouts || md.callouts.length === 0 || !showLabels) return;
	
	ctx.save();
	ctx.font = "600 11px sans-serif";
	for (const [label, xw, yw] of md.callouts) {
		const [nx, ny] = world_to_norm_swap(xw, yw, md);
		const px = nx * w;
		const py = ny * h;
		
		// Skip if coordinates are out of bounds
		if (!isWithin01(nx, ny)) continue;
		
		const metrics = ctx.measureText(label);
		const textW = metrics.width;
		const textH = 12;
		const padding = 6;
		const bx = px + 8;
		const by = py - 8 - textH;
		
		// Transparent background with subtle border
		ctx.globalAlpha = 0.3;
		ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
		ctx.beginPath();
		ctx.roundRect?.(bx, by, textW + padding * 2, textH + padding, 4);
		ctx.fill();
		
		// Text with transparency
		ctx.globalAlpha = 0.7;
		ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
		ctx.fillText(label, bx + padding, by + textH);
	}
	ctx.restore();
}

export default function AscentScatter({
	matchData,
	mapImage,
	puuid,
	width = 640,
	height = 640,
	showKills = true,
	showDeaths = true,
	rounds,
	showLabels = true,
}: {
	matchData: any;
	mapImage?: string | null;
	puuid: string;
	width?: number;
	height?: number;
	showKills?: boolean;
	showDeaths?: boolean;
	rounds?: number[];
	showLabels?: boolean;
}) {
	const roundsKey = useMemo(() => JSON.stringify(rounds || []), [rounds]);
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		let cancelled = false;
		async function run() {
			if (!canvasRef.current) return;
			
			// Load valorant content for map and agent/ability images
			let valorantContent: any = undefined;
			let charById: Record<string, Character> | undefined = undefined;
			try {
				valorantContent = await fetchValorantContent('en-US');
				const chars = Array.isArray(valorantContent?.characters) ? valorantContent.characters : [];
				charById = Object.fromEntries(chars.map((c: any) => [String(c?.id || '').toLowerCase(), c as Character]));
			} catch (_) {
				valorantContent = undefined;
				charById = undefined;
			}
			
			// Get map definition dynamically from match data
			const mapDef = await getMapDefinitionFromMatch(matchData, valorantContent);
			const baseSrc = mapImage || mapDef.displayIcon;
			
			let img: HTMLImageElement;
			try {
				img = await loadImageElement(baseSrc);
			} catch (_) {
				return;
			}
			if (cancelled) return;
			
			// Build puuid -> agentId lookup
			const players = Array.isArray(matchData?.players) ? matchData.players : [];
			const agentIdByPuuid: Record<string, string> = Object.fromEntries(players.map((p: any) => [p?.puuid, String(p?.characterId || '')]));
			const roundsSet = Array.isArray(rounds) && rounds.length > 0 ? new Set(rounds) : undefined;
			const { pts, segments } = collect_points_player(
				{ matchData },
				puuid,
				mapDef,
				{ showKills: !!showKills, showDeaths: !!showDeaths, rounds: roundsSet }
			);
			const cv = canvasRef.current;
			cv.width = width;
			cv.height = height;
			const ctx = cv.getContext("2d");
			if (!ctx) return;
			ctx.clearRect(0, 0, width, height);
			ctx.globalAlpha = 0.95;
			ctx.drawImage(img, 0, 0, width, height);
			ctx.globalAlpha = 1;
			// Lines and icons
			if (segments.length > 0) {
				ctx.lineWidth = 1.5;
				ctx.lineCap = "round";
				for (const seg of segments) {
					if (!isWithin01(seg.x1, seg.y1) || !isWithin01(seg.x2, seg.y2)) continue;
					const x1 = seg.x1 * width;
					const y1 = seg.y1 * height;
					const x2 = seg.x2 * width;
					const y2 = seg.y2 * height;
					ctx.strokeStyle = seg.isKill ? "rgba(0,255,0,0.6)" : "rgba(255,0,0,0.6)";
					ctx.beginPath();
					ctx.moveTo(x1, y1);
					ctx.lineTo(x2, y2);
					ctx.stroke();
					// Draw agent icons at endpoints (killer and victim)
					const killerAgentId = agentIdByPuuid[seg.killerPuuid || ""] || null;
					const victimAgentId = agentIdByPuuid[seg.victimPuuid || ""] || null;
					const killerIcon = agentIconUrl(killerAgentId, charById);
					const victimIcon = agentIconUrl(victimAgentId, charById);
					const killerImg = killerIcon ? await getImageCached(killerIcon) : null;
					const victimImg = victimIcon ? await getImageCached(victimIcon) : null;
					const r = 9;
					if (killerImg) drawCircleImage(ctx, killerImg, x1, y1, r, "#00ff00");
					if (victimImg) drawCircleImage(ctx, victimImg, x2, y2, r, "#ff0000");
					// If kill was via ability, draw small ability icon near victim
					if (seg.abilitySlot && killerAgentId) {
						const abIcon = abilityIconUrl(killerAgentId, seg.abilitySlot, charById);
						if (abIcon) {
							const abImg = await getImageCached(abIcon);
							if (abImg) drawCircleImage(ctx, abImg, x2 + 14, y2 - 14, 7, "#ffffff");
						}
					}
				}
			}
			// Fallback dots only if we had no segments (e.g., missing locations)
			if (segments.length === 0 && showKills && pts.kills.length > 0) {
				ctx.fillStyle = "lime";
				for (const [nx, ny] of pts.kills) {
					const x = nx * width;
					const y = ny * height;
					ctx.beginPath();
					ctx.arc(x, y, SCATTER_SIZE, 0, Math.PI * 2);
					ctx.closePath();
					ctx.fill();
				}
			}
			// Scatter deaths (red)
			if (segments.length === 0 && showDeaths && pts.deaths.length > 0) {
				ctx.fillStyle = "red";
				for (const [nx, ny] of pts.deaths) {
					const x = nx * width;
					const y = ny * height;
					ctx.beginPath();
					ctx.arc(x, y, SCATTER_SIZE, 0, Math.PI * 2);
					ctx.closePath();
					ctx.fill();
				}
			}
			plot_callouts(ctx, width, height, mapDef, showLabels);
		}
		run();
		return () => {
			cancelled = true;
		};
	}, [matchData, mapImage, puuid, width, height, showKills, showDeaths, rounds, roundsKey, showLabels]);

	return (
		<div style={{ width, height, borderRadius: 8, overflow: "hidden", backgroundColor: "#0b0e13", border: "1px solid #262a34" }}>
			<canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
		</div>
	);
}

function isWithin01(x: number, y: number): boolean {
	return Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= 1 && y >= 0 && y <= 1;
}

function drawCircleImage(ctx: CanvasRenderingContext2D, img: HTMLImageElement, cx: number, cy: number, r: number, ring: string) {
	ctx.save();
	ctx.beginPath();
	ctx.arc(cx, cy, r, 0, Math.PI * 2);
	ctx.closePath();
	ctx.clip();
	ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
	ctx.restore();
	ctx.beginPath();
	ctx.arc(cx, cy, r, 0, Math.PI * 2);
	ctx.strokeStyle = ring;
	ctx.lineWidth = 2;
	ctx.stroke();
}


