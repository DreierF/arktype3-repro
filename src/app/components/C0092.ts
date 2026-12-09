const LABELS = ['step spark', 'code meter', 'order disabled', 'field revision card', 'exterior', 'size message dependency', 'search row format', 'role score', 'exterior bundle', 'info'];

/** Version link tooltip context title archive active level size. */
export function c0092(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
