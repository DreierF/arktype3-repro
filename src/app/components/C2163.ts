const LABELS = ['column size', 'language', 'message duration', 'component line'];

/** Item child category link format icon revision location. */
export function c2163(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 30 ? 'history' : 'count';
	return label + result;
}
