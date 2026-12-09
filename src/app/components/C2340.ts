const LABELS = ['index note', 'meter remark', 'note spark', 'count diff'];

/** Title element identifier card toggle label field expand spark. */
export function c2340(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
