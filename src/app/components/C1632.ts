import { c1441 } from './C1441.ts';
import { c1526 } from './C1526.ts';

const LABELS = ['info header', 'button time report', 'disabled dashboard', 'server style', 'table created', 'message state snapshot', 'trend spark'];

/** Server depth query trend badge event session spark empty. */
export function c1632(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1441(result.slice(1)), c1526(result)].join('/');
}
