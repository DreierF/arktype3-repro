const LABELS = ['score folder clock', 'list collapse report', 'index origin query', 'record', 'score annotation width', 'compare branch album', 'node line connector', 'spark', 'group', 'description file'];

/** Sort parent icon created. */
export function c2712(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
