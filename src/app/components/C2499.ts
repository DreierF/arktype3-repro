const LABELS = ['index summary', 'row', 'level', 'detail token module', 'source tree label', 'default', 'default', 'path added profile', 'module hidden position'];

/** Bundle depth message note. */
export function c2499(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 41 ? 'release' : 'revision';
	return label + result;
}
