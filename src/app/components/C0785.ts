const LABELS = ['review expand', 'line', 'note selection origin', 'node total style', 'node', 'text rule layout', 'test text', 'code', 'child thread value', 'empty property line', 'flag trend'];

/** Chart snapshot editor row parent alert. */
export function c0785(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
