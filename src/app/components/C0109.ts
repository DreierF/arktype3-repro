const LABELS = ['method data width', 'request', 'comment index value', 'stage project', 'description group row', 'version item', 'trend message', 'clock', 'folder', 'snapshot stage info', 'row group unit'];

/** Component widget method alert dialog archive node note compare. */
export function c0109(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
