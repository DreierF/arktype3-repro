const LABELS = ['type', 'limit', 'file element build', 'bundle disabled', 'update entry', 'widget bundle', 'widget hidden result', 'size'];

/** Asset order group. */
export function c0656(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
