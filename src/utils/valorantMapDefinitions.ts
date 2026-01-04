/**
 * Valorant Map Definitions
 * Contains transformation parameters for converting world coordinates to normalized coordinates
 * for each map's minimap display.
 * Fetches data from Valorant API: https://valorant-api.com/v1/maps
 */

export type MapDef = {
	name: string;
	displayIcon: string;
	xMultiplier: number;
	yMultiplier: number;
	xScalarToAdd: number;
	yScalarToAdd: number;
	callouts?: Array<[string, number, number]>; // [label, worldX, worldY]
};

type ValorantApiMap = {
	uuid: string;
	displayName: string;
	displayIcon: string;
	xMultiplier: number;
	yMultiplier: number;
	xScalarToAdd: number;
	yScalarToAdd: number;
	callouts?: Array<{
		regionName: string;
		superRegionName: string;
		location: { x: number; y: number; z: number };
	}>;
};

// Cache for API responses
let mapsCache: Record<string, MapDef> | null = null;
let mapsCachePromise: Promise<Record<string, MapDef>> | null = null;

/**
 * Fetch all maps from Valorant API and convert to MapDef format
 * Uses caching to avoid repeated API calls
 */
async function fetchMapsFromAPI(): Promise<Record<string, MapDef>> {
	if (mapsCache) {
		return mapsCache;
	}

	if (mapsCachePromise) {
		return mapsCachePromise;
	}

	mapsCachePromise = (async () => {
		try {
			const response = await fetch('https://valorant-api.com/v1/maps');
			const data = await response.json();
			
			if (!data.status || data.status !== 200 || !Array.isArray(data.data)) {
				throw new Error('Invalid API response');
			}

			const maps: Record<string, MapDef> = {};
			const byName: Record<string, MapDef> = {};

			for (const map of data.data as ValorantApiMap[]) {
				const callouts: Array<[string, number, number]> = [];
				
				// Extract callouts from API response
				if (Array.isArray(map.callouts)) {
					for (const callout of map.callouts) {
						if (callout.location && typeof callout.location.x === 'number' && typeof callout.location.y === 'number') {
							// Format: [regionName, x, y]
							callouts.push([callout.regionName || '', callout.location.x, callout.location.y]);
						}
					}
				}

				const mapDef: MapDef = {
					name: map.displayName,
					displayIcon: map.displayIcon,
					xMultiplier: map.xMultiplier,
					yMultiplier: map.yMultiplier,
					xScalarToAdd: map.xScalarToAdd,
					yScalarToAdd: map.yScalarToAdd,
					callouts: callouts.length > 0 ? callouts : undefined,
				};

				maps[map.uuid.toLowerCase()] = mapDef;
				byName[map.displayName.toLowerCase()] = mapDef;
			}

			mapsCache = maps;
			// Store by name lookup in cache as well
			(mapsCache as any).__byName = byName;
			
			return maps;
		} catch (error) {
			console.error('Error fetching maps from Valorant API:', error);
			// Return fallback Ascent definition
			return getFallbackMaps();
		}
	})();

	return mapsCachePromise;
}

/**
 * Fallback map definitions (used if API fails)
 */
function getFallbackMaps(): Record<string, MapDef> {
	return {
		'7eaecc1b-4337-bbf6-6ab9-04b8f06b3319': {
			name: 'Ascent',
			displayIcon: 'https://media.valorant-api.com/maps/7eaecc1b-4337-bbf6-6ab9-04b8f06b3319/displayicon.png',
			xMultiplier: 0.00007,
			yMultiplier: -0.00007,
			xScalarToAdd: 0.813895,
			yScalarToAdd: 0.573242,
			callouts: [
				['Attacker Spawn', 60.0, 50.0],
				['Defender Spawn', 1995.2354, -9744.923],
				['A Site', 6153.585, -6626.2114],
				['B Site', -2344.065, -7548.511],
				['Mid Top', 2753.9297, -2129.6155],
			],
		},
	};
}

/**
 * Get map definition by map ID (UUID) or map name
 * Falls back to Ascent if not found
 * Fetches from Valorant API if not cached
 */
export async function getMapDefinition(mapId?: string | null, mapName?: string | null): Promise<MapDef> {
	const maps = await fetchMapsFromAPI();
	const byName = (maps as any).__byName || {};

	// Try by ID first
	if (mapId) {
		const byId = maps[mapId.toLowerCase()];
		if (byId) return byId;
	}

	// Try by name
	if (mapName) {
		const byNameMap = byName[mapName.toLowerCase()];
		if (byNameMap) return byNameMap;
	}

	// Fallback to Ascent
	const ascent = maps['7eaecc1b-4337-bbf6-6ab9-04b8f06b3319'];
	if (ascent) return ascent;

	// Ultimate fallback
	return getFallbackMaps()['7eaecc1b-4337-bbf6-6ab9-04b8f06b3319'];
}

/**
 * Get map definition from match data
 * Returns a promise that resolves to the map definition
 */
export async function getMapDefinitionFromMatch(matchData: any, valorantContent?: any): Promise<MapDef> {
	const mapId = matchData?.matchInfo?.mapId;
	const mapName = matchData?.matchInfo?.mapName;

	// Try to get map name from valorant content if available
	let resolvedMapName = mapName;
	if (!resolvedMapName && mapId && valorantContent) {
		const maps = Array.isArray(valorantContent.maps) ? valorantContent.maps : [];
		const assetPath = String(mapId).toLowerCase();
		const map = maps.find((m: any) => 
			String(m.assetPath || '').toLowerCase() === assetPath || 
			String(m.id || '').toLowerCase() === assetPath
		);
		if (map?.name) {
			resolvedMapName = map.name;
		}
	}

	return getMapDefinition(mapId, resolvedMapName);
}
