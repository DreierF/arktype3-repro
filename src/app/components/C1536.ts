import { c1487 } from './C1487.ts';
import { c1453 } from './C1453.ts';
import { c1513 } from './C1513.ts';

const LABELS = ['folder info', 'status file', 'user', 'remark', 'error clock filter'];

/** Model hidden collapse owner search preview spark. */
export function c1536(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1487(label), c1453(result.slice(1)), c1513(result)].join('-');
}
