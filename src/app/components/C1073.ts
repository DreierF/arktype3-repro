const LABELS = ['test', 'exterior', 'expand value task', 'task score', 'state', 'status check info', 'model snapshot figure', 'link comment', 'snapshot', 'severity'];

/** Step collapse history empty format. */
export function c1073(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
