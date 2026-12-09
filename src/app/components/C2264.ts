const LABELS = ['duration history archive', 'exterior', 'style', 'alert config baseline', 'model style element', 'line uptake', 'warning', 'update cache action', 'row annotation', 'position role token', 'marker', 'project'];

/** Selection party size pattern file dashboard unit. */
export function c2264(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
