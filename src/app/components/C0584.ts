const LABELS = ['preview condition', 'table', 'flag style', 'dependency tooltip address', 'setting note', 'range', 'button', 'parent', 'file icon task'];

/** Panel condition percent type area exterior test marker. */
export function c0584(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
