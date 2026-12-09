const LABELS = ['model filter', 'model status header', 'chart revision', 'category', 'table', 'exterior account row', 'severity value', 'source', 'history party', 'target caption'];

/** Level request icon size toggle. */
export function c1661(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
