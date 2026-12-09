const LABELS = ['widget note export', 'icon text table', 'style', 'uptake', 'role detail page', 'index limit', 'view issue editor', 'update', 'project toggle cover', 'config action dashboard'];

/** Source limit selection check exterior model version area. */
export function c0475(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'category' : 'code';
	return label + result;
}
