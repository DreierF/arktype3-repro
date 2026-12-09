const LABELS = ['value data entry', 'bundle reason', 'date account', 'field directory event', 'identifier snapshot key', 'score flag', 'filter link limit', 'comment'];

/** Method release warning collapse widget event label. */
export function c2229(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
