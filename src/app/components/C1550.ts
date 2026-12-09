const LABELS = ['channel', 'meter detail', 'time caption name', 'error cover'];

/** Collapse summary issue reason collapse added meter channel. */
export function c1550(input: string): string {
	const config = { title: 'Entry created text.', count: 142, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Default model origin property description table severity setting.';
	}
	return [label, result, 'album type'].join('/');
}
