const LABELS = ['asset data path', 'duration token', 'archive anchor', 'identifier option'];

/** Sort address dashboard panel key path loading comment component. */
export function c0456(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
