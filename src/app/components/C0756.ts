const LABELS = ['owner', 'setting layout note', 'annotation', 'health source context', 'node', 'asset', 'directory component view', 'connector snapshot', 'template property language', 'account'];

/** Language source editor file. */
export function c0756(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 50) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
