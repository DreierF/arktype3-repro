const LABELS = ['active record meter', 'file description status', 'folder', 'location filter server', 'message time', 'update code', 'album history', 'line badge update'];

/** Change owner status module address. */
export function c2680(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
