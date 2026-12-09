const LABELS = ['active state', 'build tag created', 'export sort header', 'severity template mode', 'clock time summary', 'page remark file', 'key value', 'unit', 'version row', 'note disabled', 'chart hidden menu'];

/** Origin rule toggle. */
export function c2728(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
