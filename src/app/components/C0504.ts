const LABELS = ['plugin group', 'percent annotation', 'expand child', 'pattern field height', 'text sort value', 'header default', 'table'];

/** Model selection category record section height issue. */
export function c0504(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
