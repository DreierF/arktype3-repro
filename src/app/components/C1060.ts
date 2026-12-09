const LABELS = ['document', 'field', 'content pattern context', 'report state import'];

/** Figure link identifier condition layout method icon percent percent. */
export function c1060(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
