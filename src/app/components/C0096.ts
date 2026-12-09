const LABELS = ['condition', 'revision', 'location', 'spark', 'node template profile', 'warning stage', 'import', 'target key entry', 'menu', 'remark issue parent', 'dialog location', 'summary change'];

/** Property severity figure panel child file node description. */
export function c0096(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
