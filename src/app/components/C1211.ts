const LABELS = ['log sort', 'owner issue', 'dialog time', 'note', 'icon', 'data change', 'state hidden user', 'list task task', 'location event state'];

/** Field option active marker user scope source server party. */
export function c1211(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 17 ? 'connector' : 'date';
	return label + result;
}
