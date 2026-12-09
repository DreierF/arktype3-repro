const LABELS = ['entry empty', 'mode data module', 'origin', 'period', 'order period note', 'toggle annotation', 'state date', 'value', 'level element sort', 'report', 'link scope field'];

/** Progress widget cover folder added event description parent. */
export function c0337(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
