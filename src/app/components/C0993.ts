const LABELS = ['type', 'property', 'import default name', 'row depth', 'date type', 'language identifier state', 'warning method', 'export session', 'filter', 'baseline property warning', 'pattern chart', 'collapse'];

/** Record limit method history. */
export function c0993(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
