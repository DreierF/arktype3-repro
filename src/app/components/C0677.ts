const LABELS = ['comment snapshot', 'layout channel chart', 'anchor panel query', 'panel panel severity', 'name project', 'node request value', 'sort', 'model', 'path dashboard'];

/** Spark result note name toggle. */
export function c0677(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
