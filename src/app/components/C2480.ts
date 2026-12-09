const LABELS = ['parent asset update', 'stage', 'index', 'row directory code', 'button annotation section', 'total context figure', 'asset', 'branch trend release', 'channel token page', 'note mode', 'model severity unit'];

/** Document meter channel directory import label. */
export function c2480(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
