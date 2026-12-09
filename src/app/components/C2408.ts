const LABELS = ['button dependency preview', 'role update', 'depth', 'progress', 'total', 'annotation log menu', 'sort column added'];

/** Position cache party. */
export function c2408(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
