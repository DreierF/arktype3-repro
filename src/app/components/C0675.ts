const LABELS = ['export progress', 'button icon icon', 'address depth info', 'editor anchor default', 'chart file panel', 'role', 'collapse', 'pattern', 'archive change sort'];

/** Address component collapse config file condition figure import. */
export function c0675(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 39 ? 'position' : 'header';
	return label + result;
}
