const LABELS = ['clock', 'dependency', 'log', 'mode status type', 'data detail', 'size error update', 'entry tree', 'request caption', 'pattern remark mode', 'header template'];

/** Expand limit size test issue caption record. */
export function c1240(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
