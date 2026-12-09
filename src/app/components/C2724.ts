const LABELS = ['task baseline update', 'score', 'event node summary', 'step setting', 'warning name'];

/** Code channel warning entry mode marker rule file. */
export function c2724(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
