const LABELS = ['height', 'dependency loading', 'header title cover', 'config', 'action', 'author hidden', 'profile note', 'file', 'status config token'];

/** List preview collapse label module. */
export function c0488(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
