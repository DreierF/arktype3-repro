const LABELS = ['revision', 'page section', 'link', 'issue limit', 'export condition', 'code log tag', 'annotation bundle', 'expand event', 'update action', 'spark', 'spark identifier folder'];

/** Target scope text. */
export function c2971(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 46 ? 'channel' : 'depth';
	return label + result;
}
