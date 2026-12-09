const LABELS = ['editor', 'directory text marker', 'module', 'spark author toggle', 'position view', 'import', 'annotation annotation description', 'canvas review active', 'detail'];

/** Change time group task search. */
export function c2556(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
