const LABELS = ['condition plugin link', 'language added', 'data', 'clock severity', 'method', 'list channel', 'icon meter', 'header'];

/** Description menu tooltip duration. */
export function c2180(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
