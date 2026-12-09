const LABELS = ['active', 'width selection', 'import dependency archive', 'revision page', 'name info loading', 'flag export style', 'test', 'token source', 'style date health'];

/** Option added format snapshot. */
export function c1417(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
