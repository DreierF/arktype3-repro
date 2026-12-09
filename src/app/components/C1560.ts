const LABELS = ['channel channel', 'template history setting', 'info step message', 'reason branch', 'summary channel severity', 'progress config', 'depth', 'widget size', 'order state condition', 'width'];

/** Element active owner. */
export function c1560(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
