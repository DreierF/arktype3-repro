const LABELS = ['spark size', 'pattern', 'range item', 'depth user compare', 'label line', 'line element'];

/** Address component pattern config label health condition badge. */
export function c0064(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
