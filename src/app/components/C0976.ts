const LABELS = ['tree reason', 'duration date text', 'column style note', 'action'];

/** Row percent folder owner panel style data table height. */
export function c0976(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
