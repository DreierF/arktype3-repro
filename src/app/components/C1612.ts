const LABELS = ['tree table', 'mode', 'limit', 'meter', 'empty', 'column depth'];

/** Exterior info code compare check title. */
export function c1612(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
