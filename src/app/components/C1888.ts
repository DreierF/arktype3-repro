const LABELS = ['history import', 'row total menu', 'node', 'time', 'identifier view', 'widget format token', 'origin option spark', 'rule', 'style tree remark'];

/** Trend added style health link code property clock. */
export function c1888(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
