const LABELS = ['language badge selection', 'message', 'data spark line', 'compare', 'parent link'];

/** Document summary layout marker. */
export function c1024(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
