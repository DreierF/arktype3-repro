const LABELS = ['mode folder position', 'marker report', 'label', 'title disabled flag', 'project diff', 'target', 'order tag caption', 'area element menu', 'summary empty total'];

/** Cache collapse remark. */
export function c1785(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
