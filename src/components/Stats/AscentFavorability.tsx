import React, { useEffect, useRef } from "react";

type MapDef = {
	name: string;
	displayIcon: string;
	xMultiplier: number;
	yMultiplier: number;
	xScalarToAdd: number;
	yScalarToAdd: number;
};

type Points = { kills: number[][]; deaths: number[][] };

const BINS = 1000;
const SIGMA = 10.0;
const EPS = 1e-6;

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

function buildMask(img: HTMLImageElement): boolean[][] {
	const w = img.naturalWidth || img.width;
	const h = img.naturalHeight || img.height;
	const cv = document.createElement("canvas");
	cv.width = w;
	cv.height = h;
	const ctx = cv.getContext("2d");
	if (!ctx) return Array.from({ length: h }, () => Array(w).fill(true));
	ctx.drawImage(img, 0, 0);
	let data: ImageData | null = null;
	try {
		data = ctx.getImageData(0, 0, w, h);
	} catch (_) {
		// Tainted canvas fallback: no mask cutout
		return Array.from({ length: h }, () => Array(w).fill(true));
	}
	const px = data.data;
	let hasAlphaMeaningful = false;
	for (let i = 3; i < px.length; i += 4) {
		if (px[i] !== 255) {
			hasAlphaMeaningful = true;
			break;
		}
	}
	const mask: boolean[][] = new Array(h);
	if (hasAlphaMeaningful) {
		for (let y = 0; y < h; y++) {
			const row: boolean[] = new Array(w);
			for (let x = 0; x < w; x++) {
				const idx = (y * w + x) * 4;
				row[x] = px[idx + 3] / 255 > 0.05;
			}
			mask[y] = row;
		}
		return mask;
	}
	for (let y = 0; y < h; y++) {
		const row: boolean[] = new Array(w);
		for (let x = 0; x < w; x++) {
			const idx = (y * w + x) * 4;
			const r = px[idx] / 255;
			const g = px[idx + 1] / 255;
			const b = px[idx + 2] / 255;
			const gray = 0.299 * r + 0.587 * g + 0.114 * b;
			row[x] = gray < 0.97;
		}
		mask[y] = row;
	}
	return mask;
}

function mask_to_bins(maskImg: boolean[][], bins: number): boolean[][] {
	const H = maskImg.length;
	const W = maskImg[0].length;
	const xi = new Array(bins);
	const yi = new Array(bins);
	for (let i = 0; i < bins; i++) {
		xi[i] = Math.floor((i * (W - 1)) / (bins - 1));
		yi[i] = Math.floor((i * (H - 1)) / (bins - 1));
	}
	const out: boolean[][] = new Array(bins);
	for (let j = 0; j < bins; j++) {
		const row: boolean[] = new Array(bins);
		const y = yi[j];
		for (let i = 0; i < bins; i++) row[i] = maskImg[y][xi[i]];
		out[j] = row;
	}
	return out;
}

function team_of(puuid: string, players: any[]): string | null {
	for (const p of players) if (p?.puuid === puuid) return p.teamId;
	return null;
}

function collect_points(matchObj: any, md: MapDef): Record<"Blue" | "Red", Points> {
	const pts: Record<"Blue" | "Red", Points> = {
		Blue: { kills: [], deaths: [] },
		Red: { kills: [], deaths: [] },
	};
	const players = matchObj?.players || matchObj?.matchData?.players || [];
	const rounds = matchObj?.roundResults || matchObj?.matchData?.roundResults || [];
	for (const rd of rounds) {
		for (const ps of rd?.playerStats || []) {
			for (const k of ps?.kills || []) {
				const killer = k?.killer;
				const victim = k?.victim;
				const kt = killer ? team_of(killer, players) : null;
				const vt = victim ? team_of(victim, players) : null;

				let kpos: any = null;
				if (Array.isArray(k?.playerLocations)) {
					const found = k.playerLocations.find((pl: any) => pl?.puuid === killer);
					kpos = found?.location || null;
				}
				if (kt && kpos && Number.isFinite(kpos.x) && Number.isFinite(kpos.y)) {
					const [nx, ny] = world_to_norm_swap(kpos.x, kpos.y, md);
					pts[kt as "Blue" | "Red"].kills.push([nx, ny]);
				}

				const vloc = k?.victimLocation;
				if (vt && vloc && Number.isFinite(vloc.x) && Number.isFinite(vloc.y)) {
					const [nx, ny] = world_to_norm_swap(vloc.x, vloc.y, md);
					pts[vt as "Blue" | "Red"].deaths.push([nx, ny]);
				}
			}
		}
	}
	return pts;
}

function gaussian1d(sigma: number): Float64Array {
	if (sigma <= 0) return Float64Array.from([1.0]);
	const r = Math.max(1, Math.floor(3 * sigma));
	const k = new Float64Array(2 * r + 1);
	let sum = 0;
	for (let i = -r, j = 0; i <= r; i++, j++) {
		const v = Math.exp(-(i * i) / (2 * sigma * sigma));
		k[j] = v;
		sum += v;
	}
	for (let i = 0; i < k.length; i++) k[i] /= sum;
	return k;
}

function smooth_grid(G: number[][], sigma: number): number[][] {
	if (sigma <= 0) return G;
	const kernel = gaussian1d(sigma);
	const r = (kernel.length - 1) >> 1;
	const rows = G.length;
	const cols = G[0].length;

	const afterRows: number[][] = new Array(rows);
	for (let y = 0; y < rows; y++) {
		const row = G[y];
		const padded = new Array(cols + 2 * r);
		for (let i = 0; i < r; i++) padded[i] = row[0];
		for (let i = 0; i < cols; i++) padded[i + r] = row[i];
		for (let i = 0; i < r; i++) padded[cols + r + i] = row[cols - 1];
		const outRow = new Array(cols);
		for (let x = 0; x < cols; x++) {
			let acc = 0;
			for (let k = -r; k <= r; k++) acc += kernel[k + r] * padded[x + k + r];
			outRow[x] = acc;
		}
		afterRows[y] = outRow;
	}

	const afterCols: number[][] = new Array(rows);
	for (let y = 0; y < rows; y++) afterCols[y] = new Array(cols).fill(0);
	for (let x = 0; x < cols; x++) {
		const col = new Array(rows);
		for (let y = 0; y < rows; y++) col[y] = afterRows[y][x];
		const padded = new Array(rows + 2 * r);
		for (let i = 0; i < r; i++) padded[i] = col[0];
		for (let i = 0; i < rows; i++) padded[i + r] = col[i];
		for (let i = 0; i < r; i++) padded[rows + r + i] = col[rows - 1];
		for (let y = 0; y < rows; y++) {
			let acc = 0;
			for (let k = -r; k <= r; k++) acc += kernel[k + r] * padded[y + k + r];
			afterCols[y][x] = acc;
		}
	}
	return afterCols;
}

function make_grids(pointsNorm: Points, bins: number): { Hk: number[][]; Hd: number[][] } {
	const Hk: number[][] = Array.from({ length: bins }, () => new Array(bins).fill(0));
	const Hd: number[][] = Array.from({ length: bins }, () => new Array(bins).fill(0));
	const inc = (arr: number[][], nx: number, ny: number) => {
		if (!Number.isFinite(nx) || !Number.isFinite(ny)) return;
		if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
		const xi = Math.min(Math.floor(nx * bins), bins - 1);
		const yi = Math.min(Math.floor(ny * bins), bins - 1);
		arr[yi][xi] += 1;
	};
	for (const p of pointsNorm.kills) inc(Hk, p[0], p[1]);
	for (const p of pointsNorm.deaths) inc(Hd, p[0], p[1]);
	return { Hk, Hd };
}

function flattenFiniteAbs(arr2d: number[][]): number[] {
	const out: number[] = [];
	for (const row of arr2d) for (const v of row) if (Number.isFinite(v)) out.push(Math.abs(v));
	return out;
}

function percentile(arr: number[], p: number): number {
	if (arr.length === 0) return 0.1;
	const sorted = arr.slice().sort((a, b) => a - b);
	const idx = (sorted.length - 1) * (p / 100);
	const lo = Math.floor(idx);
	const hi = Math.ceil(idx);
	if (lo === hi) return sorted[lo];
	return sorted[lo] + (idx - lo) * (sorted[hi] - sorted[lo]);
}

function favorability(Hk: number[][], Hd: number[][], sigma: number, eps: number): { fav: number[][]; vmax: number } {
	const Sk = smooth_grid(Hk, sigma);
	const Sd = smooth_grid(Hd, sigma);
	let sumK = 0;
	let sumD = 0;
	for (let j = 0; j < Sk.length; j++) for (let i = 0; i < Sk[0].length; i++) sumK += Sk[j][i];
	for (let j = 0; j < Sd.length; j++) for (let i = 0; i < Sd[0].length; i++) sumD += Sd[j][i];
	if (sumK > 0) for (let j = 0; j < Sk.length; j++) for (let i = 0; i < Sk[0].length; i++) Sk[j][i] /= sumK;
	if (sumD > 0) for (let j = 0; j < Sd.length; j++) for (let i = 0; i < Sd[0].length; i++) Sd[j][i] /= sumD;
	const fav: number[][] = new Array(Sk.length);
	for (let j = 0; j < Sk.length; j++) {
		const row: number[] = new Array(Sk[0].length);
		for (let i = 0; i < Sk[0].length; i++) row[i] = Math.log((Sk[j][i] + eps) / (Sd[j][i] + eps));
		fav[j] = row;
	}
	const vmax = Math.max(0.1, percentile(flattenFiniteAbs(fav), 98));
	return { fav, vmax };
}

function lerp(a: number, b: number, t: number): number { return a + (b - a) * t; }
function lerpColor(c1: [number, number, number], c2: [number, number, number], t: number): [number, number, number] {
	return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
}
function colormap_RdBu_r(t: number): [number, number, number] {
	const blue: [number, number, number] = [0x05, 0x30, 0x61];
	const white: [number, number, number] = [0xf7, 0xf7, 0xf7];
	const red: [number, number, number] = [0x67, 0x00, 0x1f];
	if (t <= 0.5) return lerpColor(blue, white, t / 0.5);
	return lerpColor(white, red, (t - 0.5) / 0.5);
}

function drawHeatOverlay(ctx: CanvasRenderingContext2D, fav: number[][], vmax: number, maskGrid: boolean[][], w: number, h: number, alpha: number) {
	const bins = fav.length;
	const off = document.createElement("canvas");
	off.width = bins;
	off.height = bins;
	const octx = off.getContext("2d");
	if (!octx) return;
	const img = octx.createImageData(bins, bins);
	const data = img.data;
	for (let y = 0; y < bins; y++) {
		for (let x = 0; x < bins; x++) {
			const idx = (y * bins + x) * 4;
			const v = fav[y][x];
			if (!maskGrid[y][x] || !Number.isFinite(v)) { data[idx+3] = 0; continue; }
			const t = Math.max(0, Math.min(1, (v + vmax) / (2 * vmax)));
			const [r, g, b] = colormap_RdBu_r(t);
			data[idx] = r; data[idx+1] = g; data[idx+2] = b; data[idx+3] = Math.round(alpha * 255);
		}
	}
	octx.putImageData(img, 0, 0);
	ctx.save();
	ctx.imageSmoothingEnabled = true;
	ctx.drawImage(off, 0, 0, w, h);
	ctx.restore();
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

export default function AscentFavorability({ matchData, mapImage, team, width = 640, height = 640 }: { matchData: any; mapImage?: string | null; team: "Blue" | "Red"; width?: number; height?: number; }) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		let cancelled = false;
		async function run() {
			if (!canvasRef.current) return;
			const baseSrc = mapImage || MAP.displayIcon;
			let img: HTMLImageElement;
			try { img = await loadImageElement(baseSrc); } catch (_) { return; }
			if (cancelled) return;
			const maskImg = buildMask(img);
			const maskGrid = mask_to_bins(maskImg, BINS);
			const ptsAll = collect_points({ matchData }, MAP);
			const pts = ptsAll[team];
			const { Hk, Hd } = make_grids(pts, BINS);
			const { fav, vmax } = favorability(Hk, Hd, SIGMA, EPS);
			for (let y = 0; y < BINS; y++) for (let x = 0; x < BINS; x++) if (!maskGrid[y][x]) fav[y][x] = NaN;
			const cv = canvasRef.current;
			cv.width = width;
			cv.height = height;
			const ctx = cv.getContext("2d");
			if (!ctx) return;
			ctx.clearRect(0, 0, width, height);
			ctx.globalAlpha = 0.95;
			ctx.drawImage(img, 0, 0, width, height);
			ctx.globalAlpha = 1;
			drawHeatOverlay(ctx, fav, vmax, maskGrid, width, height, 0.7);
			plot_callouts(ctx, width, height, MAP);
			// simple colorbar
			const barW = 10, barH = Math.round(height * 0.35), bx = width - barW - 14, by = Math.round(height * 0.32);
			for (let j = 0; j < barH; j++) {
				const t = 1 - j / (barH - 1);
				const [r, g, b] = colormap_RdBu_r(t);
				ctx.fillStyle = `rgb(${r},${g},${b})`;
				ctx.fillRect(bx, by + j, barW, 1);
			}
			ctx.strokeStyle = "white";
			ctx.strokeRect(bx - 1, by - 1, barW + 2, barH + 2);
			ctx.fillStyle = "white";
			ctx.font = "bold 11px sans-serif";
			ctx.textAlign = "right";
			ctx.textBaseline = "middle";
			ctx.fillText(`+${vmax.toFixed(2)}`, bx - 6, by + 8);
			ctx.fillText("0", bx - 6, by + barH / 2);
			ctx.fillText(`-${vmax.toFixed(2)}`, bx - 6, by + barH - 8);
		}
		run();
		return () => { cancelled = true; };
	}, [matchData, mapImage, team, width, height]);

	return (
		<div style={{ width, height, borderRadius: 8, overflow: "hidden", backgroundColor: "#0b0e13", border: "1px solid #262a34" }}>
			<canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
		</div>
	);
}


