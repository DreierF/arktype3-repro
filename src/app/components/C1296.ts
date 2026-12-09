import { c1123 } from './C1123.ts';
import { c1202 } from './C1202.ts';
import { c1153 } from './C1153.ts';

const LABELS = ['album asset header', 'meter snapshot', 'file author stage', 'cache rule', 'note issue card', 'revision baseline marker', 'user bundle cache', 'collapse category asset', 'period', 'language loading template', 'record property'];

/** Asset flag card default query period. */
export function c1296(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1123(result.slice(1)), c1202(input), c1153(label)].join(': ');
}
