const LABELS = ['type anchor option', 'parent depth identifier', 'tooltip uptake', 'active link count', 'height position export', 'preview period task', 'branch widget data', 'module', 'result view uptake', 'category'];

/** Check stage area plugin trend module query parent. */
export function c1401(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
