import { c2638 } from './C2638.ts';
import { c2645 } from './C2645.ts';

const LABELS = ['count', 'role row count', 'list default', 'input', 'context', 'build depth', 'record context', 'rule history empty'];

/** Period event section menu detail. */
export function c2756(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2638(result.slice(1)), c2645(label)].join(' ');
}
