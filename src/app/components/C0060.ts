const LABELS = ['parent progress selection', 'archive', 'parent', 'type value expand', 'project', 'report log', 'warning cache code', 'width header', 'score', 'alert', 'badge', 'count error'];

/** Input property version flag score model figure remark. */
export function c0060(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 50) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
