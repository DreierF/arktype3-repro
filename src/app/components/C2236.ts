const LABELS = ['project height', 'dependency status', 'rating document session', 'sort menu sort', 'check dialog bundle', 'duration option', 'plugin branch', 'trend', 'icon issue remark', 'release cover', 'issue data'];

/** Property filter method. */
export function c2236(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
