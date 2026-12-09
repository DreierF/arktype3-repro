const LABELS = ['info setting', 'user child', 'order added', 'clock type', 'project', 'release', 'step identifier', 'test export', 'time', 'property', 'filter', 'default'];

/** Header content compare selection view limit label. */
export function c2452(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
