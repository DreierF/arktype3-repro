const LABELS = ['document', 'caption cover card', 'update check', 'total', 'node token', 'review selection cover', 'identifier target author', 'height table action', 'document', 'history', 'progress sort diff'];

/** Code exterior size pattern name layout mode. */
export function c2455(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 11 ? 'sort' : 'path';
	return label + result;
}
