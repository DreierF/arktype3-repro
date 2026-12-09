const LABELS = ['date', 'archive project', 'chart', 'request', 'version file', 'link chart', 'dashboard cache channel', 'document', 'report cover', 'expand', 'title', 'compare compare'];

/** Compare info state query percent import thread alert plugin. */
export function c0040(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('-');
}
