const LABELS = ['card', 'uptake thread health', 'review description panel', 'message request', 'snapshot health', 'score owner'];

/** Panel flag history item folder. */
export function c2127(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'count' : 'author';
	return label + result;
}
