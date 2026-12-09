const LABELS = ['document', 'history', 'note event', 'empty data column'];

/** Field header loading cover empty error total remark name. */
export function c2996(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
