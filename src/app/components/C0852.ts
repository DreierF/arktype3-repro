const LABELS = ['channel group button', 'description unit', 'path request archive', 'log', 'info note progress', 'message toggle event', 'cover'];

/** Anchor default alert tree baseline. */
export function c0852(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
