const LABELS = ['size stage profile', 'created toggle', 'user', 'icon condition', 'update step', 'panel session info'];

/** Task line disabled request node. */
export function c2036(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
