import { c0381 } from './C0381.ts';
import { c0397 } from './C0397.ts';
import { c0390 } from './C0390.ts';

const LABELS = ['token', 'channel widget', 'baseline', 'mode anchor archive', 'size review bundle', 'group address component', 'hidden', 'result'];

/** Check height account report tree component. */
export function c0540(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0381(label), c0397(result.slice(1)), c0390(result)].join('-');
}
