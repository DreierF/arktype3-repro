const LABELS = ['component button scope', 'history', 'button', 'button hidden', 'label state', 'plugin hidden column', 'test detail'];

/** Added total input origin depth version compare context order. */
export function c0856(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
