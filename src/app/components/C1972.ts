const LABELS = ['entry', 'score log folder', 'address', 'profile', 'view', 'description sort', 'selection party', 'group', 'alert action view', 'role entry method'];

/** Section title caption path tooltip. */
export function c1972(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
