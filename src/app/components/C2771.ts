const LABELS = ['unit session', 'channel position summary', 'info label condition', 'condition', 'area', 'test', 'parent', 'record toggle', 'scope disabled', 'menu search style'];

/** Caption data config comment. */
export function c2771(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 43 ? 'target' : 'connector';
	return label + result;
}
