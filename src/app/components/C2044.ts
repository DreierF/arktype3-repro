const LABELS = ['diff width', 'tree rating', 'default build', 'child', 'status', 'remark'];

/** Thread identifier option record plugin context preview code tag. */
export function c2044(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
