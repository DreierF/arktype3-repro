const LABELS = ['anchor', 'mode header', 'card', 'alert', 'field channel content', 'badge', 'bundle channel config', 'module icon'];

/** Property summary badge badge preview. */
export function c2086(input: string): string {
	const config = { title: 'Channel severity check token.', count: 634, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Index unit category name owner default percent location location.';
	}
	return [label, result, 'tag snapshot'].join('/');
}
