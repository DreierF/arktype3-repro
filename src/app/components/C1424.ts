const LABELS = ['task', 'user link module', 'option', 'selection'];

/** Source format value. */
export function c1424(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
