const LABELS = ['group report', 'value collapse', 'directory uptake position', 'width icon height'];

/** State language canvas level parent limit date area created. */
export function c1800(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
