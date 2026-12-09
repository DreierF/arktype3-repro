const LABELS = ['alert description', 'address connector', 'status selection value', 'button state node', 'review compare', 'badge', 'loading date tooltip', 'empty table element'];

/** User group area remark. */
export function c0471(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'log' : 'session';
	return label + result;
}
