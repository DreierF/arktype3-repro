const LABELS = ['expand entry', 'bundle', 'event branch level', 'review', 'address', 'button', 'child', 'group method title', 'element unit'];

/** Index loading compare source. */
export function c0352(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
