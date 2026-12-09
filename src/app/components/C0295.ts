const LABELS = ['filter', 'stage toggle query', 'created tooltip chart', 'widget query trend', 'directory toggle server', 'release', 'order', 'entry event template', 'address snapshot mode', 'card role row'];

/** Progress scope model description hidden. */
export function c0295(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 16 ? 'widget' : 'page';
	return label + result;
}
