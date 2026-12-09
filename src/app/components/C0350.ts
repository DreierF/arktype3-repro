const LABELS = ['editor', 'connector', 'account', 'test text', 'widget icon figure', 'type warning'];

/** Change order album rule field. */
export function c0350(input: string): string {
	const config = { title: 'Selection figure toggle index.', count: 90, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Version link duration menu type.';
	}
	return [label, result, 'channel file'].join(' ');
}
