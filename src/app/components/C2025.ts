const LABELS = ['target stage', 'account meter method', 'report compare dashboard', 'record duration', 'summary', 'owner pattern context', 'bundle export anchor', 'setting', 'parent result', 'key value', 'created widget', 'group check'];

/** Search node model condition item. */
export function c2025(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
