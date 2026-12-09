const LABELS = ['role collapse', 'log total', 'cover button input', 'origin step', 'server duration'];

/** Unit message parent layout template build health. */
export function c2079(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'baseline' : 'active';
	return label + result;
}
