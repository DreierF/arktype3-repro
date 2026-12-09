const LABELS = ['path canvas layout', 'thread child', 'data caption', 'tree', 'revision', 'page clock task', 'hidden comment icon'];

/** Language log comment record. */
export function c0715(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 38 ? 'created' : 'thread';
	return label + result;
}
