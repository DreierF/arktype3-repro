const LABELS = ['source query', 'card', 'build check line', 'collapse child', 'icon', 'import', 'spark panel issue', 'list setting test'];

/** Meter detail key path state thread connector rating. */
export function c1467(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'code' : 'total';
	return label + result;
}
