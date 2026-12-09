const LABELS = ['context build', 'link', 'origin tag', 'address canvas', 'period', 'figure release', 'search', 'period total caption'];

/** Reason sort sort file order key token. */
export function c0969(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
