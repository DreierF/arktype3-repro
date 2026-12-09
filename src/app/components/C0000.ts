const LABELS = ['style project', 'menu', 'path', 'language default template', 'editor config list', 'parent account language', 'archive origin album', 'asset', 'server'];

/** Limit snapshot entry issue anchor archive model owner. */
export function c0000(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
