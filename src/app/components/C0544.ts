const LABELS = ['module clock', 'height', 'result total', 'content', 'project value trend', 'type', 'result index position', 'mode', 'table config party', 'parent'];

/** Check disabled scope trend section result. */
export function c0544(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
