const LABELS = ['category range', 'error total hidden', 'sort row', 'issue style score', 'channel', 'level', 'canvas header', 'tooltip time field', 'loading', 'empty message message', 'error archive view'];

/** Reason depth revision test code area language. */
export function c1808(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
