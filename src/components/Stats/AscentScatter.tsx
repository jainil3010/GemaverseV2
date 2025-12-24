import React, { useEffect, useMemo, useRef } from "react";
import { fetchValorantContent } from "@/lib/api";

type MapDef = {
	name: string;
	displayIcon: string;
	xMultiplier: number;
	yMultiplier: number;
	xScalarToAdd: number;
	yScalarToAdd: number;
};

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

const MAP: MapDef = {
	name: "Ascent",
	displayIcon:
		"https://media.valorant-api.com/maps/7eaecc1b-4337-bbf6-6ab9-04b8f06b3319/displayicon.png",
	xMultiplier: 0.00007,
	yMultiplier: -0.00007,
	xScalarToAdd: 0.813895,
	yScalarToAdd: 0.573242,
};

const CALLOUTS: Array<[string, number, number]> = [
	["Attacker Spawn", 60.0, 50.0],
	["Defender Spawn", 1995.2354, -9744.923],
	["A Site", 6153.585, -6626.2114],
	["B Site", -2344.065, -7548.511],
	["Mid Top", 2753.9297, -2129.6155],
];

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

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, areaPx2: number, fill: string, stroke: string) {
	const outerR = Math.max(3, Math.sqrt(areaPx2 / Math.PI));
	const innerR = outerR * 0.5;
	const spikes = 5;
	let rot = (Math.PI / 2) * 3;
	ctx.beginPath();
	ctx.moveTo(x, y - outerR);
	for (let i = 0; i < spikes; i++) {
		let cx = x + Math.cos(rot) * outerR;
		let cy = y + Math.sin(rot) * outerR;
		ctx.lineTo(cx, cy);
		rot += Math.PI / spikes;
		cx = x + Math.cos(rot) * innerR;
		cy = y + Math.sin(rot) * innerR;
		ctx.lineTo(cx, cy);
		rot += Math.PI / spikes;
	}
	ctx.closePath();
	ctx.fillStyle = fill;
	ctx.strokeStyle = stroke;
	ctx.lineWidth = 1.2;
	ctx.fill();
	ctx.stroke();
}

function plot_callouts(ctx: CanvasRenderingContext2D, w: number, h: number, md: MapDef) {
	ctx.save();
	ctx.font = "bold 12px sans-serif";
	for (const [label, xw, yw] of CALLOUTS) {
		const [nx, ny] = world_to_norm_swap(xw, yw, md);
		const px = nx * w;
		const py = ny * h;
		drawStar(ctx, px, py, 220, "yellow", "black");
		const metrics = ctx.measureText(label);
		const textW = metrics.width;
		const textH = 14;
		const bx = px + 12;
		const by = py - 12 - textH;
		ctx.globalAlpha = 0.75;
		ctx.fillStyle = "black";
		ctx.strokeStyle = "yellow";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.roundRect?.(bx, by, textW + 12, textH + 8, 6);
		ctx.fill();
		ctx.globalAlpha = 1;
		ctx.stroke();
		ctx.fillStyle = "yellow";
		ctx.fillText(label, bx + 6, by + textH);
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
}: {
	matchData: any;
	mapImage?: string | null;
	puuid: string;
	width?: number;
	height?: number;
	showKills?: boolean;
	showDeaths?: boolean;
	rounds?: number[];
}) {
	const roundsKey = useMemo(() => JSON.stringify(rounds || []), [rounds]);
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		let cancelled = false;
		async function run() {
			if (!canvasRef.current) return;
			const baseSrc = mapImage || MAP.displayIcon;
			let img: HTMLImageElement;
			try {
				img = await loadImageElement(baseSrc);
			} catch (_) {
				return;
			}
			if (cancelled) return;
			// Load valorant content for agent/ability images (fallback to CDN if unavailable)
			let charById: Record<string, Character> | undefined = undefined;
			try {
				const content = await fetchValorantContent('en-US');
				const chars = Array.isArray(content?.characters) ? content.characters : [];
				charById = Object.fromEntries(chars.map((c: any) => [String(c?.id || '').toLowerCase(), c as Character]));
			} catch (_) {
				charById = undefined;
			}
			// Build puuid -> agentId lookup
			const players = Array.isArray(matchData?.players) ? matchData.players : [];
			const agentIdByPuuid: Record<string, string> = Object.fromEntries(players.map((p: any) => [p?.puuid, String(p?.characterId || '')]));
			const roundsSet = Array.isArray(rounds) && rounds.length > 0 ? new Set(rounds) : undefined;
			const { pts, segments } = collect_points_player(
				{ matchData },
				puuid,
				MAP,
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
			plot_callouts(ctx, width, height, MAP);
		}
		run();
		return () => {
			cancelled = true;
		};
	}, [matchData, mapImage, puuid, width, height, showKills, showDeaths, rounds, roundsKey]);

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


