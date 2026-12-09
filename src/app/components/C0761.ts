const LABELS = ['percent duration reason', 'condition file', 'label profile export', 'icon diff album', 'detail error option', 'report method release', 'location progress'];

/** Stage path line caption index. */
export function c0761(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
