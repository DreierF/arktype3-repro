import { c0083 } from './C0083.ts';
import { c0066 } from './C0066.ts';

const LABELS = ['summary health', 'section', 'tag method', 'time', 'content dependency', 'score cover child', 'order', 'button node', 'spark', 'mode', 'comment check', 'trend severity import'];

/** Rule context step description format status import collapse. */
export function c0220(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0083(input), c0066(result)].join('/');
}
