const LABELS = ['field', 'setting', 'preview layout', 'category view template', 'reason item type', 'expand', 'dialog default', 'rating', 'area panel'];

/** Diff owner change depth state rule task. */
export function c2172(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
