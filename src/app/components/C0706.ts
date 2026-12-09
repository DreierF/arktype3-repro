const LABELS = ['severity', 'task', 'header hidden', 'token'];

/** Group thread issue unit position link. */
export function c0706(input: string): string {
	const config = { title: 'Plugin marker property annotation cover total layout event.', count: 318, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Default filter created session selection.';
	}
	return [label, result, 'count duration'].join('/');
}
