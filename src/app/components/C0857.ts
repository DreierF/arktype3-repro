const LABELS = ['location identifier', 'dependency tooltip score', 'period error', 'folder', 'action channel default', 'rule update', 'active user figure', 'order', 'spark test target'];

/** Stage order count action expand. */
export function c0857(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
