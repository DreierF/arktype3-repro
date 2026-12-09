const LABELS = ['result', 'owner query', 'position method link', 'layout layout module', 'server language comment', 'branch view caption', 'date', 'test panel content', 'result score', 'stage', 'figure title test', 'area editor position'];

/** Album history marker disabled. */
export function c2221(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
