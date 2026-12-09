const LABELS = ['thread', 'caption', 'row', 'connector tooltip query', 'format data widget', 'compare'];

/** Title unit profile role. */
export function c2915(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 18 ? 'disabled' : 'search';
	return label + result;
}
