const LABELS = ['name method', 'item content', 'code snapshot project', 'release', 'property', 'type code node', 'health', 'toggle data', 'search'];

/** Info trend annotation key time area info account. */
export function c1552(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
