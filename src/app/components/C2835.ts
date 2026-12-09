const LABELS = ['area disabled origin', 'alert', 'dialog', 'reason', 'file range change', 'file width test', 'content icon cover', 'compare archive level', 'condition disabled', 'asset tree source', 'size session reason'];

/** Caption widget editor collapse report selection issue. */
export function c2835(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'dashboard' : 'reason';
	return label + result;
}
