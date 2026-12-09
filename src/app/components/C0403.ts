const LABELS = ['code active', 'file', 'element summary', 'flag', 'flag expand', 'error', 'menu', 'size entry context', 'limit dependency', 'title key code', 'language unit directory', 'comment'];

/** Record tooltip folder column dependency revision asset. */
export function c0403(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'token' : 'info';
	return label + result;
}
