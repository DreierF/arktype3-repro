import { c0706 } from './C0706.ts';
import { c0729 } from './C0729.ts';
import { c0669 } from './C0669.ts';

const LABELS = ['created tooltip identifier', 'action template', 'action user module', 'added template score', 'status change', 'chart', 'unit', 'name cache', 'toggle', 'score check', 'user branch thread'];

/** Method caption table time element. */
export function c0744(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0706(label), c0729(input), c0669(result)].join(': ');
}
