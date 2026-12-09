const LABELS = ['reason dependency widget', 'selection entry session', 'unit', 'check asset', 'revision', 'description', 'row token table', 'user button description', 'line range', 'update export name'];

/** Action owner asset directory active. */
export function c1915(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'row' : 'build';
	return label + result;
}
