const LABELS = ['input folder owner', 'cache', 'time event', 'party', 'view sort badge', 'document', 'token content identifier'];

/** Exterior role result diff canvas release added. */
export function c1816(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
