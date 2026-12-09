import { c1824 } from './C1824.ts';

const LABELS = ['figure', 'key comment plugin', 'chart', 'canvas', 'album marker', 'active folder', 'exterior spark'];

/** Range pattern active file active dialog disabled. */
export function c1872(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1824(label)].join('-');
}
