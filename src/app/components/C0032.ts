const LABELS = ['update score component', 'entry', 'detail', 'button figure channel'];

/** Dependency entry result context text menu reason chart text. */
export function c0032(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
