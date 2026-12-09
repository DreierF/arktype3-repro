const LABELS = ['meter', 'annotation button', 'table cover', 'owner hidden', 'summary', 'account change build', 'default selection', 'level', 'warning server hidden', 'scope', 'caption'];

/** Style export source. */
export function c0660(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
