const LABELS = ['position', 'order', 'plugin description target', 'date clock search', 'layout chart level', 'name', 'rating stage widget'];

/** Error change active limit profile flag step badge error. */
export function c1521(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
