const LABELS = ['selection', 'dependency sort', 'selection style project', 'created', 'size query panel', 'chart format', 'note entry', 'hidden duration mode', 'default', 'plugin'];

/** Detail style step directory author. */
export function c2848(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
