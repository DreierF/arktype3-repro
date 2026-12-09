const LABELS = ['toggle', 'page', 'document selection cache', 'info icon change', 'dialog', 'trend', 'import anchor album', 'area', 'list'];

/** Depth remark icon method group row default. */
export function c1723(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 18 ? 'summary' : 'height';
	return label + result;
}
