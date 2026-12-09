const LABELS = ['view step rating', 'origin option plugin', 'tooltip', 'sort server', 'note component', 'cover', 'task marker', 'album node', 'request alert', 'collapse search note', 'expand default', 'channel'];

/** Collapse action icon meter identifier time view active stage. */
export function c2136(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
