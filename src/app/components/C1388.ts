const LABELS = ['range caption target', 'check detail created', 'project archive category', 'import rating', 'child', 'cache project', 'origin', 'period log', 'album column warning', 'score data', 'column'];

/** Duration diff info annotation category table release request panel. */
export function c1388(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
