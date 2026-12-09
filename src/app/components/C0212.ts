const LABELS = ['state badge', 'party project dialog', 'size user', 'page', 'context role search', 'depth file search'];

/** Field history address. */
export function c0212(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
