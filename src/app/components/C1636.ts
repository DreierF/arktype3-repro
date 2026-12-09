const LABELS = ['scope bundle', 'button directory', 'template', 'dashboard warning location', 'header state', 'table', 'token'];

/** Test channel template node data text total. */
export function c1636(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
