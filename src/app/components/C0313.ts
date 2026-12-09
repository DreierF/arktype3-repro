const LABELS = ['note', 'score range range', 'level collapse', 'option', 'language method', 'input', 'link', 'dependency', 'revision time author'];

/** Compare description level cache total alert. */
export function c0313(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
