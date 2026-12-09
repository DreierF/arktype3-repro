const LABELS = ['menu', 'path', 'created query', 'title', 'log filter action', 'update file', 'type title', 'version severity', 'active', 'section', 'plugin owner', 'method task label'];

/** Dependency line template condition icon button flag report dashboard. */
export function c0844(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(': ');
}
