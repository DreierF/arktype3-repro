const LABELS = ['comment', 'search', 'issue', 'record key context', 'caption detail', 'canvas button format', 'active', 'count panel'];

/** Pattern marker channel bundle change collapse caption. */
export function c2424(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
