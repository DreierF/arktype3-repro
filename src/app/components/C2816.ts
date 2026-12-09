const LABELS = ['profile limit code', 'revision', 'language', 'editor', 'field card health'];

/** Unit method hidden text title panel location. */
export function c2816(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
