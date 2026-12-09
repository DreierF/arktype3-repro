const LABELS = ['expand', 'note', 'comment origin', 'disabled', 'entry table height', 'link date caption', 'data spark'];

/** Line tag unit event check note position. */
export function c0760(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
