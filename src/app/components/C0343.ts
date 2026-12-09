const LABELS = ['severity level', 'query', 'asset', 'list', 'figure', 'link', 'mode', 'loading component added', 'order active order'];

/** Card report condition layout. */
export function c0343(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 43 ? 'module' : 'result';
	return label + result;
}
