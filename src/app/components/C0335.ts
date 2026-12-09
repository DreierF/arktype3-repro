const LABELS = ['folder badge', 'canvas', 'model note', 'dashboard', 'trend', 'build', 'spark build note'];

/** Tag expand status tree label element limit canvas position. */
export function c0335(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 34 ? 'setting' : 'folder';
	return label + result;
}
