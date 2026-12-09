import { c0368 } from './C0368.ts';
import { c0323 } from './C0323.ts';

const LABELS = ['request', 'review', 'option label option', 'total setting', 'code', 'list comment remark', 'message record import', 'flag empty', 'sort'];

/** State exterior template message. */
export function c0444(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0368(input), c0323(label)].join('/');
}
