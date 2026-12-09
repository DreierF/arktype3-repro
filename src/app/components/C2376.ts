const LABELS = ['project child property', 'message name icon', 'time', 'template reason note', 'project marker', 'alert export', 'template file created', 'location', 'file warning cache', 'view mode state'];

/** Depth uptake table address type. */
export function c2376(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}
