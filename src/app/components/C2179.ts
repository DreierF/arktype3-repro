const LABELS = ['icon target report', 'level', 'disabled meter context', 'check'];

/** Group duration summary line action. */
export function c2179(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'connector' : 'mode';
	return label + result;
}
