const LABELS = ['menu path flag', 'data change', 'label layout', 'clock health', 'child', 'comment pattern', 'import', 'import row', 'server section button', 'progress', 'rule status tooltip', 'report setting'];

/** Step state category content added data title. */
export function c0216(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
