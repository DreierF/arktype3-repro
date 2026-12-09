const LABELS = ['archive template label', 'test state menu', 'source file', 'note', 'marker marker code', 'key asset reason', 'message step label', 'card', 'option', 'element revision', 'warning section property', 'menu'];

/** Style import dialog node. */
export function c1155(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 50 ? 'loading' : 'record';
	return label + result;
}
