const LABELS = ['meter', 'severity tree progress', 'plugin plugin', 'entry input section', 'icon total chart', 'module', 'field page album', 'compare rule row', 'text', 'dependency', 'result source', 'option info plugin'];

/** State view thread node. */
export function c0283(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 37 ? 'data' : 'level';
	return label + result;
}
