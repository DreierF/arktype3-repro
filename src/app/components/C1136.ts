const LABELS = ['error entry', 'scope location address', 'asset', 'trend style detail'];

/** Layout badge expand asset table created element. */
export function c1136(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
