const LABELS = ['result score action', 'button user', 'added input', 'button text', 'text', 'field', 'date version query', 'period plugin', 'rule server', 'flag server tag', 'table', 'count detail'];

/** Time archive anchor folder parent address thread code. */
export function c2596(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
