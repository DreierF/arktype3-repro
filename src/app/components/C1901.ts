const LABELS = ['log', 'header', 'location', 'field', 'report property', 'default table', 'depth label compare', 'element release'];

/** Toggle trend percent report position thread key issue date. */
export function c1901(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
