const LABELS = ['module review link', 'build step default', 'request pattern', 'diff plugin'];

/** Chart diff total. */
export function c0839(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 44 ? 'user' : 'build';
	return label + result;
}
