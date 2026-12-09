const LABELS = ['mode area link', 'item', 'rule', 'export default', 'log range', 'party'];

/** Component editor marker reason. */
export function c1752(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
