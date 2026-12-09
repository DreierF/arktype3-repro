const LABELS = ['label trend', 'default', 'token user request', 'style revision period', 'rating tree', 'selection level', 'label style width', 'log widget connector'];

/** Layout data model created state detail marker. */
export function c1960(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
