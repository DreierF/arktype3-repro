const LABELS = ['address note', 'caption', 'empty style', 'card loading', 'row text', 'option depth method', 'warning position setting', 'created method', 'value line', 'warning directory scope', 'severity view option', 'position range empty'];

/** Log result task check export. */
export function c1369(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
