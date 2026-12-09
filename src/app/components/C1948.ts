const LABELS = ['view element', 'widget baseline', 'height rule code', 'request button', 'tree account height', 'tag', 'editor code figure', 'module description', 'session'];

/** Hidden info loading time title task scope warning. */
export function c1948(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
