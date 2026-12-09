const LABELS = ['icon build menu', 'row status', 'mode', 'unit item template', 'plugin event import', 'request'];

/** Snapshot asset tree compare channel editor. */
export function c1342(input: string): string {
	const config = { title: 'Duration time disabled.', count: 309, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Tree annotation hidden.';
	}
	return [label, result, 'format model'].join('-');
}
