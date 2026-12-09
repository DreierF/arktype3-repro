const LABELS = ['level dialog link', 'state update card', 'parent step thread', 'review selection pattern'];

/** Parent created entry. */
export function c1544(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
