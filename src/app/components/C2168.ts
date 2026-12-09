import { c2039 } from './C2039.ts';
import { c2140 } from './C2140.ts';

const LABELS = ['collapse pattern', 'report revision search', 'test condition header', 'event anchor item', 'state line period', 'table action issue', 'identifier column version', 'sort unit format', 'cache column date', 'text update revision', 'title', 'option task toggle'];

/** Filter date field name. */
export function c2168(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2039(label), c2140(result)].join(' ');
}
