const LABELS = ['annotation', 'toggle limit diff', 'layout active', 'parent revision account', 'export header', 'task level disabled', 'language export', 'update data trend', 'message import author', 'order', 'area height', 'section'];

/** Group name order role group tag progress view. */
export function c2927(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'log' : 'percent';
	return label + result;
}
