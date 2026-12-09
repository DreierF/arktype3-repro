const LABELS = ['link', 'rating', 'archive uptake', 'language level scope', 'info', 'page depth', 'update path collapse', 'scope', 'time caption condition'];

/** Hidden thread score module baseline progress baseline export chart. */
export function c1733(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
