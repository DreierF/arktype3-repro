const LABELS = ['annotation', 'check history error', 'project', 'path user', 'default code', 'style empty project', 'file target test', 'depth link', 'anchor', 'filter trend', 'element', 'limit sort order'];

/** Badge data button release message. */
export function c0496(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
