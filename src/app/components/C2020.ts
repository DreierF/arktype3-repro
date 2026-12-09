const LABELS = ['description', 'status request', 'thread date', 'trend', 'percent file'];

/** Line note format health flag model. */
export function c2020(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
