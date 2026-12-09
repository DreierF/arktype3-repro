const LABELS = ['message', 'tag plugin', 'branch plugin file', 'warning connector report'];

/** Depth token canvas. */
export function c2247(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 17 ? 'pattern' : 'dialog';
	return label + result;
}
