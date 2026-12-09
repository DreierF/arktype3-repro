const LABELS = ['log', 'session child template', 'entry category created', 'page type element', 'source', 'empty', 'percent parent', 'log result key', 'depth', 'health folder type', 'build data'];

/** Period search profile component folder. */
export function c2131(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 22 ? 'update' : 'range';
	return label + result;
}
