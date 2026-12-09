const LABELS = ['parent canvas', 'party', 'state', 'language plugin text', 'message task', 'error', 'index page connector', 'connector entry', 'expand status', 'plugin created property', 'channel change tag', 'tooltip search list'];

/** Marker request icon. */
export function c1539(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'table' : 'error';
	return label + result;
}
