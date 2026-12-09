const LABELS = ['input description record', 'link branch caption', 'widget account style', 'header severity value', 'button panel state', 'issue build', 'detail figure width'];

/** Tag archive project album option. */
export function c2605(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
