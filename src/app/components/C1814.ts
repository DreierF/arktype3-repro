const LABELS = ['page config', 'search', 'profile', 'text channel template'];

/** Source card badge. */
export function c1814(input: string): string {
	const config = { title: 'Collapse cache config action field language editor dashboard.', count: 453, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Width report input active review source.';
	}
	return [label, result, 'label search'].join('/');
}
