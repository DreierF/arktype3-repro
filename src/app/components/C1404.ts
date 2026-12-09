const LABELS = ['time', 'test', 'format sort', 'name', 'role badge stage', 'asset', 'added'];

/** Log history expand default limit caption history dialog. */
export function c1404(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
