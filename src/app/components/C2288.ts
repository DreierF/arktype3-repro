const LABELS = ['change order tooltip', 'item history anchor', 'step style group', 'summary', 'scope', 'spark', 'directory row', 'badge cover status', 'editor role', 'key', 'error column column'];

/** Server severity element text line card step address percent. */
export function c2288(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
