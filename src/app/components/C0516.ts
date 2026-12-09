const LABELS = ['path value', 'panel', 'plugin', 'canvas', 'config exterior limit', 'log', 'date', 'editor module', 'status exterior trend', 'badge origin hidden', 'view server field'];

/** Spark period build range. */
export function c0516(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
