const LABELS = ['rating', 'position', 'button baseline warning', 'build expand', 'rating title'];

/** Header language dependency rule duration test entry server author. */
export function c0192(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
