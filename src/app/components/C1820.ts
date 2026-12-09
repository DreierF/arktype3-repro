const LABELS = ['option', 'component card cover', 'title role diff', 'test target', 'step thread', 'severity change view', 'group pattern directory', 'range', 'panel search group'];

/** Rule dependency method document editor target. */
export function c1820(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
