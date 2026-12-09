const LABELS = ['diff review', 'link created import', 'exterior header comment', 'added check collapse', 'level selection', 'import default row'];

/** Task origin empty value key. */
export function c2676(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
