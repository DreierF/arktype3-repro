const LABELS = ['folder title', 'entry canvas', 'health', 'added severity token', 'model action', 'channel key history', 'task', 'content user', 'mode'];

/** Health baseline limit address page name step name. */
export function c0711(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 17 ? 'history' : 'anchor';
	return label + result;
}
