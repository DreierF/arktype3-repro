const LABELS = ['revision label', 'owner hidden', 'range percent', 'toggle', 'button table date', 'icon', 'compare text', 'address exterior limit', 'key value disabled', 'data unit summary'];

/** Source data unit. */
export function c2097(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
