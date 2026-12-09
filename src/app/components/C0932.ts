const LABELS = ['module path project', 'file query folder', 'index result method', 'path', 'status height unit', 'spark disabled check', 'review canvas'];

/** Snapshot content issue tag project chart. */
export function c0932(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
