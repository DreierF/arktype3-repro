const LABELS = ['badge album role', 'tag', 'mode', 'value', 'dependency disabled'];

/** Record state page path icon search parent. */
export function c0360(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
