const LABELS = ['level', 'column collapse', 'target preview', 'field header', 'entry', 'source test', 'state', 'line', 'annotation depth info', 'score selection path', 'clock content'];

/** Total default baseline meter value detail range thread. */
export function c2041(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
