const LABELS = ['percent message', 'module', 'loading branch widget', 'alert message', 'count update info', 'unit', 'build uptake baseline', 'key', 'revision folder'];

/** Duration event build error period comment layout. */
export function c1313(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
