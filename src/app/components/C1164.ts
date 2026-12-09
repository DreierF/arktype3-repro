const LABELS = ['message party', 'archive', 'state module annotation', 'header column uptake', 'module property period', 'caption parent', 'file percent version', 'size info area', 'loading status', 'time', 'address loading'];

/** Child dependency review index key view. */
export function c1164(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
