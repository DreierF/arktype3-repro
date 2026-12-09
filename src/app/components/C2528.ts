const LABELS = ['tag', 'address date marker', 'branch condition log', 'disabled content icon', 'template', 'source step', 'content uptake button', 'content', 'branch caption status', 'tooltip', 'score', 'unit area caption'];

/** Date index target import format. */
export function c2528(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
