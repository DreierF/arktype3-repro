const LABELS = ['task child', 'server', 'meter level data', 'context status option', 'group', 'build rating filter', 'template', 'element figure', 'issue name row', 'album', 'editor'];

/** Test list build compare disabled. */
export function c0841(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
