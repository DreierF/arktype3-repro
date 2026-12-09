const LABELS = ['selection note identifier', 'source check', 'cover', 'caption', 'summary meter pattern', 'thread source', 'rule exterior label', 'count disabled', 'child origin'];

/** Section score review view meter. */
export function c2317(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
