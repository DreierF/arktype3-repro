const LABELS = ['condition chart export', 'user parent revision', 'project date step', 'record', 'origin expand', 'item', 'format', 'percent', 'width', 'score compare', 'height asset', 'period style'];

/** Author input type file method task badge. */
export function c0563(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'caption' : 'note';
	return label + result;
}
