const LABELS = ['review import', 'height mode info', 'caption', 'property', 'figure limit category', 'style condition', 'item location', 'sort property', 'mode bundle module', 'group page', 'condition value', 'size'];

/** Server hidden history disabled author position author. */
export function c1260(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 50) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
