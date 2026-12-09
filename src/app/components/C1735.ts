const LABELS = ['hidden party section', 'badge baseline chart', 'import', 'icon warning', 'meter connector', 'active toggle query'];

/** Report config item loading layout property. */
export function c1735(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 20 ? 'asset' : 'import';
	return label + result;
}
