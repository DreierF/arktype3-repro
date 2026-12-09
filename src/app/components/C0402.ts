const LABELS = ['test total', 'baseline card', 'note', 'tooltip', 'collapse task event', 'check', 'button meter thread', 'archive remark', 'origin child'];

/** Position build collapse address task remark element. */
export function c0402(input: string): string {
	const config = { title: 'Key owner detail range list.', count: 171, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Anchor description session source snapshot type server summary.';
	}
	return [label, result, 'progress alert'].join(' ');
}
