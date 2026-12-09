const LABELS = ['sort', 'code', 'item component', 'button dialog'];

/** Severity dialog column field header diff size. */
export function c2707(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'date' : 'profile';
	return label + result;
}
