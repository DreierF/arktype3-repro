const LABELS = ['link search', 'figure canvas', 'diff rating code', 'tree field', 'alert channel log', 'default'];

/** Rule search album update file location element message. */
export function c1254(input: string): string {
	const config = { title: 'Source alert value.', count: 178, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Dashboard error tree empty mode chart created.';
	}
	return [label, result, 'list tree'].join(' ');
}
