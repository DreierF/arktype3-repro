const LABELS = ['log', 'tooltip comment', 'level', 'element', 'profile row', 'table', 'collapse', 'badge'];

/** Depth plugin element build alert code panel. */
export function c2171(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 23 ? 'view' : 'plugin';
	return label + result;
}
