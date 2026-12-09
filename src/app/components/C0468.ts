const LABELS = ['order path depth', 'line', 'unit view', 'entry archive element', 'cache', 'menu', 'title style', 'property annotation', 'origin editor', 'text', 'added added severity'];

/** Bundle tooltip record order. */
export function c0468(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
