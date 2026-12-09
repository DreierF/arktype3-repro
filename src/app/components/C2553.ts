const LABELS = ['setting channel', 'loading', 'action description search', 'tooltip canvas', 'snapshot menu account', 'mode range', 'severity', 'depth', 'button document user', 'path reason branch'];

/** Record version origin stage language row model cover description. */
export function c2553(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
