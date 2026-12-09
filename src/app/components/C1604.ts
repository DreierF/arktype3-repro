import { c1527 } from './C1527.ts';
import { c1593 } from './C1593.ts';

const LABELS = ['album', 'session', 'widget data', 'preview release', 'reason pattern', 'template unit', 'sort profile info', 'child'];

/** Branch request child album type type element loading. */
export function c1604(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1527(result), c1593(input)].join(': ');
}
