const LABELS = ['label collapse score', 'preview dependency flag', 'selection mode', 'record filter', 'reason field alert', 'change area header', 'dialog code'];

/** Profile format size value update error data added folder. */
export function c1876(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
