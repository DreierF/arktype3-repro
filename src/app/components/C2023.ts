const LABELS = ['method widget', 'reason', 'anchor section layout', 'log', 'severity rule', 'section dashboard', 'count', 'item badge'];

/** Warning added content property. */
export function c2023(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 21 ? 'widget' : 'sort';
	return label + result;
}
