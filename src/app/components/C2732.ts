const LABELS = ['exterior progress meter', 'line', 'title entry baseline', 'template', 'message severity test', 'uptake', 'table account', 'text role remark', 'target', 'style', 'token format', 'widget menu percent'];

/** Session value thread editor caption. */
export function c2732(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}
