const LABELS = ['content check', 'export', 'dialog button profile', 'review added group', 'data level default', 'layout album empty', 'header condition', 'view order', 'count error empty', 'project connector', 'clock'];

/** Action archive build count. */
export function c0716(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
