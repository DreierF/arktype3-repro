const LABELS = ['template field', 'line detail', 'level account editor', 'layout', 'token update', 'target tree added'];

/** Account date comment dependency build progress card duration. */
export function c1407(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'account' : 'update';
	return label + result;
}
