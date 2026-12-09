const LABELS = ['party editor module', 'menu', 'code disabled', 'update link context', 'section icon range', 'update connector'];

/** Account state link index server account percent node field. */
export function c0555(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 15 ? 'empty' : 'test';
	return label + result;
}
