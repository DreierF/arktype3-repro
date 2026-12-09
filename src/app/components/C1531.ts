const LABELS = ['key sort', 'tag model account', 'target', 'search index depth', 'code', 'depth', 'entry filter address', 'health'];

/** Thread dashboard compare role. */
export function c1531(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 46 ? 'selection' : 'action';
	return label + result;
}
