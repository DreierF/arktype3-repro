const LABELS = ['duration severity remark', 'trend', 'date alert health', 'table'];

/** Property template summary size description sort search selection. */
export function c2784(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
