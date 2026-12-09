const LABELS = ['role update server', 'count', 'identifier setting', 'size trend', 'duration', 'directory', 'icon', 'snapshot', 'version dependency', 'config dialog', 'release archive detail', 'folder'];

/** Score compare tag. */
export function c1792(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
