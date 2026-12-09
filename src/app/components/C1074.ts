const LABELS = ['snapshot panel', 'icon column', 'score', 'server percent alert', 'record', 'button info', 'account'];

/** Period collapse date version type folder menu order. */
export function c1074(input: string): string {
	const config = { title: 'Session profile exterior location diff.', count: 575, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Thread unit user created path condition review.';
	}
	return [label, result, 'warning trend'].join('/');
}
