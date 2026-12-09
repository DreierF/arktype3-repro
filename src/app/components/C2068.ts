const LABELS = ['snapshot', 'archive total rating', 'option', 'score', 'target', 'entry', 'profile'];

/** Duration content time file archive cover change party. */
export function c2068(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
