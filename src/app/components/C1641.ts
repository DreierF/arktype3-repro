const LABELS = ['item user clock', 'history', 'count', 'warning query component', 'language', 'group thread', 'format', 'channel update baseline', 'clock', 'item', 'score input editor'];

/** Connector state name description total status author. */
export function c1641(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
