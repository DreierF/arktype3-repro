const LABELS = ['size bundle state', 'change option depth', 'area table style', 'review', 'preview editor item', 'alert', 'annotation session', 'column value line', 'condition scope'];

/** Baseline revision toggle profile. */
export function c2445(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
