const LABELS = ['line toggle', 'title anchor size', 'session button model', 'type', 'result total'];

/** Sort record target component channel diff hidden. */
export function c2080(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
