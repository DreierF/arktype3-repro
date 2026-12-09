const LABELS = ['value field stage', 'section', 'server empty', 'entry'];

/** Anchor step tree. */
export function c1551(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 33 ? 'figure' : 'line';
	return label + result;
}
