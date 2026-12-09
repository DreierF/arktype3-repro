const LABELS = ['view tooltip menu', 'event review event', 'target empty', 'update', 'review key total', 'caption', 'figure title column', 'folder', 'group album', 'input style'];

/** Code info icon type sort link. */
export function c2729(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
