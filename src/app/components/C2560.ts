const LABELS = ['depth', 'identifier', 'title revision', 'toggle rating', 'clock', 'branch', 'history cover state', 'group mode selection', 'unit scope archive'];

/** Pattern width folder module channel figure history selection reason. */
export function c2560(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
