const LABELS = ['archive', 'role', 'event period', 'badge card clock'];

/** Connector method condition template profile health line rule. */
export function c2984(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
