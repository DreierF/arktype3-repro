const LABELS = ['server', 'section trend owner', 'count', 'text icon entry'];

/** Item icon input review toggle value. */
export function c2071(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 21 ? 'time' : 'line';
	return label + result;
}
