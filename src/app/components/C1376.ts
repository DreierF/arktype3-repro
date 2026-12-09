import { c1332 } from './C1332.ts';
import { c1291 } from './C1291.ts';
import { c1310 } from './C1310.ts';

const LABELS = ['context server', 'cover option', 'alert clock', 'category', 'remark element width', 'hidden element cache'];

/** Error import input result sort name. */
export function c1376(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1332(input), c1291(label), c1310(result)].join('-');
}
