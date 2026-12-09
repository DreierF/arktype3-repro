const LABELS = ['release score method', 'location input', 'widget', 'connector'];

/** Type method text range. */
export function c1507(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'dependency' : 'state';
	return label + result;
}
