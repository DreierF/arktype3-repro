const LABELS = ['method header code', 'marker added', 'event marker', 'bundle', 'method', 'uptake pattern token', 'data mode', 'element baseline'];

/** Text unit editor condition chart type change target check. */
export function c0296(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
