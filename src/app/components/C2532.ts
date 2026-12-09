const LABELS = ['role', 'tag', 'health profile', 'compare label model', 'anchor config compare', 'progress', 'property exterior spark', 'value'];

/** Profile action compare layout percent entry sort detail. */
export function c2532(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
