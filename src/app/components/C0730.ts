const LABELS = ['cache', 'info property', 'tree warning', 'description role', 'level unit report', 'user node', 'percent total', 'report column content', 'meter change', 'dialog record button'];

/** Condition bundle dialog directory. */
export function c0730(input: string): string {
	const config = { title: 'Release source field meter import.', count: 861, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Filter thread key file input caption canvas.';
	}
	return [label, result, 'name chart'].join('/');
}
