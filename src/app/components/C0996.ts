const LABELS = ['created record', 'config', 'origin option', 'widget score', 'dialog file', 'data branch icon', 'preview', 'action token', 'address scope name', 'score snapshot', 'event'];

/** Check preview module record editor status. */
export function c0996(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
