const LABELS = ['template change', 'health label setting', 'column plugin', 'data alert', 'position index', 'author', 'directory caption dashboard', 'task category', 'width template', 'error check', 'log filter log'];

/** Column section identifier node entry size active. */
export function c1196(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
