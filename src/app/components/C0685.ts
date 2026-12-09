const LABELS = ['test query list', 'label branch message', 'event scope', 'origin label loading', 'collapse tree method', 'progress position', 'note', 'search pattern build', 'menu'];

/** Column model badge figure text version status session. */
export function c0685(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
