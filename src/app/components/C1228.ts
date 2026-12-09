const LABELS = ['page', 'branch icon export', 'table badge', 'uptake result health', 'limit annotation', 'report height', 'state author rule', 'log dialog', 'server label bundle', 'change size'];

/** Alert row account line. */
export function c1228(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
