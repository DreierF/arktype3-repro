const LABELS = ['update address', 'meter', 'trend', 'archive connector', 'detail rating description'];

/** Scope figure section height. */
export function c2720(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
