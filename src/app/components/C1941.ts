const LABELS = ['period dashboard', 'content date', 'limit', 'key', 'view tree line', 'alert alert menu', 'marker anchor profile', 'status owner code', 'document tree version', 'archive', 'header'];

/** Content connector severity. */
export function c1941(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
