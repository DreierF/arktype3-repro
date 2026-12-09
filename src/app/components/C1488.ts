const LABELS = ['method label document', 'baseline active source', 'channel trend', 'depth state added'];

/** Chart asset name property category trend annotation period. */
export function c1488(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
