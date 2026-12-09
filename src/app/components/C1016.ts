const LABELS = ['table widget', 'directory code time', 'tag file', 'marker', 'project', 'search area', 'progress name channel', 'message date'];

/** Table asset language archive. */
export function c1016(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
