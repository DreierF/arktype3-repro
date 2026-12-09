const LABELS = ['line profile preview', 'server', 'review order', 'clock section', 'toggle', 'date', 'percent default', 'bundle code', 'status index template', 'header', 'level'];

/** Hidden request entry category. */
export function c2349(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
