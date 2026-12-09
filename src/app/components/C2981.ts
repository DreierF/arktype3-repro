const LABELS = ['bundle', 'location property', 'version tree level', 'connector bundle count', 'task server', 'info event property', 'party origin', 'flag element event'];

/** Preview figure menu entry line annotation index table. */
export function c2981(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
