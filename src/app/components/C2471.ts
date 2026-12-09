const LABELS = ['hidden log hidden', 'reason position file', 'address album width', 'property size compare', 'dashboard setting task'];

/** Filter search diff channel compare clock alert expand. */
export function c2471(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 20 ? 'layout' : 'server';
	return label + result;
}
