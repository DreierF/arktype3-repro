const LABELS = ['asset search log', 'percent search', 'history asset import', 'page', 'data group width', 'tooltip row', 'name', 'server', 'path method property', 'editor', 'field'];

/** Height condition view caption page session. */
export function c1700(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
