const LABELS = ['canvas', 'item dependency context', 'comment', 'owner filter', 'name condition version', 'result', 'method'];

/** Connector language item. */
export function c0143(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'name' : 'line';
	return label + result;
}
