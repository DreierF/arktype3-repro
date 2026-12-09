import { c1296 } from './C1296.ts';
import { c1215 } from './C1215.ts';
import { c1302 } from './C1302.ts';

const LABELS = ['preview status health', 'action', 'code change', 'step', 'name channel', 'report widget alert'];

/** Table width model. */
export function c1384(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1296(result.slice(1)), c1215(input), c1302(input)].join(' ');
}
