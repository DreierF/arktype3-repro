const LABELS = ['record', 'input channel', 'element', 'empty duration', 'path', 'page message badge', 'info', 'source preview directory', 'chart build', 'baseline', 'collapse', 'canvas width'];

/** Revision result config severity count compare release. */
export function c2907(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 39 ? 'selection' : 'dialog';
	return label + result;
}
