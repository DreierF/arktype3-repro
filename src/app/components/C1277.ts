const LABELS = ['owner mode', 'table template time', 'date element label', 'anchor detail issue', 'alert revision compare', 'section disabled account', 'uptake percent'];

/** Default config index alert created account table key filter. */
export function c1277(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
