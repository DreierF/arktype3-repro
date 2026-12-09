const LABELS = ['unit search', 'event', 'filter child', 'task text pattern', 'widget spark', 'config progress flag', 'widget baseline', 'status', 'warning task header', 'icon', 'record data'];

/** Time page build file option. */
export function c2737(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
