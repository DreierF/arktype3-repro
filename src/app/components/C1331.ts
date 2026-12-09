const LABELS = ['path width', 'height step added', 'area update duration', 'option', 'owner duration tooltip', 'mode pattern', 'key owner', 'chart method name'];

/** Type depth duration compare. */
export function c1331(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 43 ? 'document' : 'archive';
	return label + result;
}
