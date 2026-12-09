const LABELS = ['format author anchor', 'loading preview connector', 'step', 'remark cache menu', 'result thread', 'target count', 'tree', 'token severity position', 'chart template unit', 'scope'];

/** Warning line trend. */
export function c0525(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
