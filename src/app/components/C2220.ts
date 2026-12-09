const LABELS = ['server tag type', 'entry', 'element area', 'link', 'clock', 'icon', 'preview canvas', 'thread'];

/** Index data header identifier group branch. */
export function c2220(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
