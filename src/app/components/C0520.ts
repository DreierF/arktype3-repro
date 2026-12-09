const LABELS = ['review owner channel', 'period role identifier', 'language', 'thread page', 'dashboard project input', 'content flag'];

/** Snapshot folder channel cover change. */
export function c0520(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
