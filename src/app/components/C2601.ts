const LABELS = ['template log', 'check sort content', 'target view', 'created', 'view server', 'source', 'location', 'compare release session'];

/** Card disabled query dependency link group author record alert. */
export function c2601(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
