const LABELS = ['editor', 'detail count method', 'warning setting', 'search unit key', 'event origin figure', 'disabled history', 'toggle parent address'];

/** Position range active token action loading. */
export function c2011(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'language' : 'duration';
	return label + result;
}
