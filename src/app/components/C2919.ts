const LABELS = ['expand pattern preview', 'rating field issue', 'condition annotation', 'session', 'target format exterior', 'request clock', 'label card clock'];

/** Entry property score build view compare parent result section. */
export function c2919(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 12 ? 'info' : 'content';
	return label + result;
}
