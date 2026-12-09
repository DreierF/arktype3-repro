const LABELS = ['diff', 'snapshot figure session', 'origin profile', 'row project review', 'panel archive event', 'connector tooltip disabled', 'total tree expand', 'test duration', 'layout comment', 'title selection code'];

/** Key severity account module table. */
export function c1617(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
