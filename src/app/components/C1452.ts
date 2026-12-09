import { c1383 } from './C1383.ts';
import { c1381 } from './C1381.ts';

const LABELS = ['source', 'document message clock', 'chart', 'session change name'];

/** Section sort meter target created model spark hidden icon. */
export function c1452(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1383(input), c1381(result)].join(' ');
}
