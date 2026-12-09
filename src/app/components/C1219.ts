const LABELS = ['document source loading', 'file entry tooltip', 'icon limit', 'state', 'user', 'group archive size', 'archive chart address'];

/** Cover group sort marker. */
export function c1219(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'warning' : 'view';
	return label + result;
}
