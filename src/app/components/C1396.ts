const LABELS = ['summary', 'order', 'test', 'dashboard filter check', 'history annotation chart', 'thread list step', 'identifier tooltip', 'input build data', 'item', 'directory'];

/** State file update widget setting check date. */
export function c1396(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
