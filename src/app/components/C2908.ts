const LABELS = ['category', 'info parent', 'branch', 'rating', 'view health', 'list disabled duration', 'source note', 'address style remark', 'info entry header', 'author link dashboard'];

/** Style progress owner option exterior result. */
export function c2908(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
