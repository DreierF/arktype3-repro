const LABELS = ['album folder', 'entry field', 'child empty action', 'data percent query', 'editor test'];

/** Location severity title thread. */
export function c0320(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
