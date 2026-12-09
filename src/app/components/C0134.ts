const LABELS = ['depth widget import', 'item request', 'model', 'context meter progress'];

/** Style card template icon history. */
export function c0134(input: string): string {
	const config = { title: 'Query entry template layout.', count: 660, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Archive issue description baseline flag directory method icon.';
	}
	return [label, result, 'profile added'].join('-');
}
