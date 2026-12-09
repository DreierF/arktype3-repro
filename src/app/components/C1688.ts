const LABELS = ['log rating', 'version model', 'directory event', 'step', 'record total header'];

/** Data rating loading button. */
export function c1688(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
