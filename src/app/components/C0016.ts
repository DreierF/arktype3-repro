const LABELS = ['canvas album', 'button message marker', 'version marker', 'marker thread template', 'created', 'group remark message', 'error flag', 'plugin target', 'data origin line', 'result node', 'width cover', 'annotation code'];

/** Menu issue folder width result info exterior row. */
export function c0016(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
