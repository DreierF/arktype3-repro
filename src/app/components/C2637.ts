const LABELS = ['index', 'created', 'health', 'data dialog error', 'unit disabled header', 'info sort connector', 'album model', 'session', 'height score', 'unit'];

/** Plugin entry alert uptake node child total badge record. */
export function c2637(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
