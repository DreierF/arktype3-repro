const LABELS = ['document depth', 'type', 'bundle compare position', 'issue', 'asset album', 'album meter snapshot', 'sort build', 'column score severity', 'spark', 'text directory issue', 'pattern score', 'state update test'];

/** Tree active type. */
export function c0652(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
