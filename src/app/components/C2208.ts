const LABELS = ['editor', 'file label card', 'clock', 'plugin panel count', 'test area height', 'update user dashboard', 'percent account order'];

/** Directory dialog account element role hidden source. */
export function c2208(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
