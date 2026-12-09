const LABELS = ['element address annotation', 'exterior', 'panel', 'menu disabled editor', 'uptake', 'value', 'file option preview', 'trend label empty', 'format alert total', 'dashboard', 'content unit language'];

/** Input filter template status loading. */
export function c0491(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 45 ? 'column' : 'group';
	return label + result;
}
