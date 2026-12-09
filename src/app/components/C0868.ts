import { c0691 } from './C0691.ts';
import { c0679 } from './C0679.ts';
import { c0722 } from './C0722.ts';

const LABELS = ['history panel', 'group', 'link', 'field disabled', 'uptake', 'width'];

/** Project import section list note button query result archive. */
export function c0868(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0691(result), c0679(label), c0722(result.slice(1))].join('-');
}
