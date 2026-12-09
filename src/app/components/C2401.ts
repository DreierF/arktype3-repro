const LABELS = ['profile cache', 'level target', 'address view', 'template diff section', 'level baseline identifier', 'change', 'total', 'author task period', 'created', 'percent history', 'location', 'period unit directory'];

/** Header source position. */
export function c2401(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
