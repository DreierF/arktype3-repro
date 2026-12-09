const LABELS = ['order', 'section', 'role warning', 'time author size', 'style text type', 'exterior baseline', 'scope', 'import icon'];

/** Step area exterior percent canvas row. */
export function c2972(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
