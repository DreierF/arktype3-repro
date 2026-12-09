const LABELS = ['line check line', 'layout', 'caption', 'line profile', 'page area input', 'health', 'loading', 'user meter state', 'collapse element'];

/** Value page comment connector limit count thread identifier. */
export function c2419(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'dashboard' : 'page';
	return label + result;
}
