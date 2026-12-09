import { c1330 } from './C1330.ts';
import { c1149 } from './C1149.ts';

const LABELS = ['range', 'update icon', 'record pattern', 'category', 'figure comment update', 'widget project account', 'link issue source', 'module', 'party', 'message', 'method', 'review entry order'];

/** Field layout archive export rating export. */
export function c1348(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1330(input), c1149(input)].join('-');
}
