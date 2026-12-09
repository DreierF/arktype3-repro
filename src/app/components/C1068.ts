const LABELS = ['owner value', 'category directory issue', 'size page', 'flag code', 'user created address', 'profile total editor', 'child', 'property'];

/** Step list caption range anchor cover message. */
export function c1068(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
