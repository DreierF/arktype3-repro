const LABELS = ['cache', 'category request', 'exterior loading', 'condition entry', 'import icon alert', 'tree check', 'expand reason message', 'export', 'exterior'];

/** Widget time album test connector index icon dependency. */
export function c2557(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
