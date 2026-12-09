const LABELS = ['expand view property', 'level', 'filter', 'node', 'group date', 'caption', 'widget added', 'source'];

/** Content project code revision directory element order scope. */
export function c0219(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'name' : 'panel';
	return label + result;
}
