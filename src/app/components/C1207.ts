const LABELS = ['canvas node', 'review index rule', 'dependency origin node', 'panel loading context'];

/** Comment selection context content. */
export function c1207(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'channel' : 'detail';
	return label + result;
}
