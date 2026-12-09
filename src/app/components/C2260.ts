const LABELS = ['depth', 'module', 'parent style stage', 'origin action export', 'header'];

/** Check active panel field annotation empty comment health. */
export function c2260(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
