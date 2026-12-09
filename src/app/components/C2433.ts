const LABELS = ['empty project comment', 'order size', 'channel', 'panel label', 'entry pattern search', 'target author name', 'target', 'line expand', 'exterior', 'unit', 'preview trend model', 'error owner property'];

/** Style selection created build role hidden. */
export function c2433(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
