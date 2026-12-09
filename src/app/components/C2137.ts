const LABELS = ['release tooltip message', 'step plugin identifier', 'content', 'user baseline chart', 'warning compare', 'created', 'cover item', 'profile', 'author stage', 'node rating', 'step percent uptake'];

/** Dashboard canvas pattern context duration empty diff. */
export function c2137(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
