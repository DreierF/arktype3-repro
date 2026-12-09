const LABELS = ['info list', 'template', 'marker change score', 'created', 'text review text', 'size view archive', 'button list chart', 'reason', 'health', 'property sort'];

/** Address severity trend entry editor level build. */
export function c0308(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
