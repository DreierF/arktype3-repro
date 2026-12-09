const LABELS = ['origin', 'content entry view', 'title state', 'cover', 'info created', 'expand option', 'index button import', 'address badge build', 'row severity spark', 'name type'];

/** Health server identifier. */
export function c0929(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
