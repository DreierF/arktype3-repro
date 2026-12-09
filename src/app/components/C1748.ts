const LABELS = ['spark module', 'build', 'session thread', 'build build'];

/** Input origin condition. */
export function c1748(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
