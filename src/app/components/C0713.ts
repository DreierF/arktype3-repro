const LABELS = ['thread spark icon', 'uptake', 'property depth', 'snapshot', 'anchor option', 'label', 'active', 'chart level summary', 'filter element thread', 'task total', 'depth percent option'];

/** Canvas label collapse document active empty. */
export function c0713(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
