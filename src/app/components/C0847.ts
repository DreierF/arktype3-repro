const LABELS = ['button', 'remark', 'card', 'unit preview'];

/** Link language collapse release change marker compare component. */
export function c0847(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'role' : 'file';
	return label + result;
}
