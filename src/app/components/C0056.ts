const LABELS = ['property', 'empty percent', 'tag query', 'active stage loading', 'stage', 'owner alert date', 'field option type'];

/** Health location directory snapshot branch. */
export function c0056(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
