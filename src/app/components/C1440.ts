const LABELS = ['active project element', 'search rating title', 'section depth format', 'state', 'range figure', 'empty', 'channel', 'cover rule change', 'server token level', 'project name', 'default', 'expand name'];

/** Caption tree identifier canvas token anchor archive. */
export function c1440(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
