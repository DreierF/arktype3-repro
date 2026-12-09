const LABELS = ['health dashboard panel', 'group record editor', 'link album profile', 'canvas field record', 'key summary entry'];

/** Rule link status sort. */
export function c1216(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
