const LABELS = ['row', 'cache', 'label document height', 'export'];

/** File content button table selection stage. */
export function c0231(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 34 ? 'token' : 'layout';
	return label + result;
}
