const LABELS = ['item', 'total range', 'data event', 'area'];

/** Marker warning date selection dialog element status selection count. */
export function c0499(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'preview' : 'baseline';
	return label + result;
}
