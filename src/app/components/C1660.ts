const LABELS = ['message entry', 'button', 'label preview pattern', 'category section', 'setting annotation node', 'style info', 'table', 'progress parent'];

/** Width pattern cache query field title test. */
export function c1660(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
