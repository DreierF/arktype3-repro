const LABELS = ['active', 'template plugin disabled', 'asset asset', 'caption area flag', 'tree', 'card', 'disabled author'];

/** Description canvas log tag session rule event project. */
export function c2175(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 34 ? 'archive' : 'query';
	return label + result;
}
