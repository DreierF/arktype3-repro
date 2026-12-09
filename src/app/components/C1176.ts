const LABELS = ['role input connector', 'style empty change', 'change', 'request category note'];

/** Title progress severity loading owner code marker. */
export function c1176(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 44) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
