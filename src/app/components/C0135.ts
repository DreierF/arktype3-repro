const LABELS = ['info trend', 'value path', 'state import warning', 'label request'];

/** Name baseline group request disabled detail scope. */
export function c0135(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'history' : 'parent';
	return label + result;
}
