const LABELS = ['name property', 'width', 'range import flag', 'event count', 'event sort type', 'element', 'total server source', 'dashboard module', 'group build'];

/** Row reason address build input summary user added compare. */
export function c2017(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
