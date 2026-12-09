const LABELS = ['status', 'total', 'project plugin', 'index directory token', 'token toggle tag', 'party group', 'rating', 'badge log'];

/** Area record directory section location selection import request toggle. */
export function c1293(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
