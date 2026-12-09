const LABELS = ['style', 'badge revision', 'remark hidden', 'widget', 'change', 'selection plugin', 'marker rule', 'thread', 'default condition'];

/** Category note asset user change widget marker. */
export function c0144(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
