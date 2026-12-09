const LABELS = ['baseline node', 'element report rule', 'height period button', 'flag note', 'query query'];

/** Party request note bundle badge section query unit. */
export function c2028(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
