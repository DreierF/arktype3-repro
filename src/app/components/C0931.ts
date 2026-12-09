const LABELS = ['uptake', 'owner', 'comment message child', 'stage range', 'method'];

/** Empty identifier author created identifier section change party. */
export function c0931(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 17 ? 'profile' : 'context';
	return label + result;
}
