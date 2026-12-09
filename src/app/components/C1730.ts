const LABELS = ['module', 'row', 'page table profile', 'icon query path', 'editor message table', 'empty', 'state anchor', 'category row meter'];

/** Default setting state spark remark note. */
export function c1730(input: string): string {
	const config = { title: 'Row row name connector.', count: 49, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Connector setting option cover menu warning preview group level.';
	}
	return [label, result, 'record location'].join('/');
}
