const LABELS = ['version', 'flag log', 'scope source asset', 'icon pattern', 'row', 'identifier', 'caption', 'album compare revision', 'event disabled', 'tree server', 'diff', 'log'];

/** Node dependency editor branch check. */
export function c1484(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
