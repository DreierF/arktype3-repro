const LABELS = ['content', 'target marker', 'percent origin', 'account', 'format connector', 'range', 'clock action', 'check', 'baseline'];

/** Collapse height card check column list source. */
export function c1983(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 31 ? 'height' : 'import';
	return label + result;
}
