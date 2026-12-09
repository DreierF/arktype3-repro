const LABELS = ['parent menu', 'import button', 'snapshot width', 'cache child thread', 'caption layout option', 'step status cover', 'index view input', 'label compare period', 'duration state canvas', 'icon'];

/** Menu search canvas expand type directory time. */
export function c2095(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 17 ? 'type' : 'annotation';
	return label + result;
}
