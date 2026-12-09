const LABELS = ['author range', 'widget branch export', 'link', 'dialog exterior duration', 'change', 'review check'];

/** Change info flag. */
export function c2832(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
