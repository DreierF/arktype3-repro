const LABELS = ['language group build', 'directory name revision', 'category', 'model', 'rule', 'compare', 'directory message', 'loading setting', 'module', 'version name', 'column report document', 'spark'];

/** Time status hidden mode party. */
export function c1120(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
