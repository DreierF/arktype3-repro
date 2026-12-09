const LABELS = ['header range', 'profile task added', 'rule compare', 'identifier selection', 'channel', 'range progress', 'dialog caption', 'state', 'item uptake duration', 'baseline', 'component header channel', 'marker icon'];

/** Sort child severity report data badge text tooltip. */
export function c2565(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
