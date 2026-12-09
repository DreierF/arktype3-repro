const LABELS = ['method filter', 'bundle width', 'area', 'header compare', 'thread', 'party', 'pattern trend size', 'log table'];

/** Asset diff test baseline list template. */
export function c1225(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
