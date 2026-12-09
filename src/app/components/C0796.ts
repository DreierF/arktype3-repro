import { c0764 } from './C0764.ts';

const LABELS = ['config value trend', 'chart', 'document', 'parent element'];

/** Component detail layout order index. */
export function c0796(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0764(label)].join(' ');
}
