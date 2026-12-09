const LABELS = ['widget group', 'value', 'document bundle', 'archive source'];

/** Caption alert created. */
export function c1543(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 20 ? 'collapse' : 'empty';
	return label + result;
}
