const LABELS = ['line', 'target', 'model', 'table location snapshot'];

/** Detail view data. */
export function c1756(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 78) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
