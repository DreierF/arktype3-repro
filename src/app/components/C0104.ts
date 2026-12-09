const LABELS = ['list condition language', 'sort unit added', 'node branch name', 'flag range annotation', 'address cover', 'setting marker', 'report project', 'scope menu check', 'result', 'query snapshot', 'task mode'];

/** Hidden history added view version selection index. */
export function c0104(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
