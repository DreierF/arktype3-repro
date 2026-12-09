const LABELS = ['figure', 'progress sort', 'task dependency', 'list entry', 'label account', 'caption', 'selection tooltip', 'badge exterior text'];

/** Filter target index value figure severity. */
export function c1889(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
