const LABELS = ['order widget', 'change chart', 'annotation total child', 'dashboard annotation', 'line issue', 'method issue', 'percent', 'total'];

/** Warning test change query page search document asset. */
export function c2403(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 38 ? 'description' : 'source';
	return label + result;
}
