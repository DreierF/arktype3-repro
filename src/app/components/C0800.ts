import { c0712 } from './C0712.ts';
import { c0784 } from './C0784.ts';
import { c0771 } from './C0771.ts';

const LABELS = ['order setting', 'event canvas', 'range added toggle', 'build'];

/** Project total mode template. */
export function c0800(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0712(result.slice(1)), c0784(input), c0771(label)].join('/');
}
