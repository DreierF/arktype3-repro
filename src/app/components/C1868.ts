import { c1755 } from './C1755.ts';
import { c1749 } from './C1749.ts';

const LABELS = ['value remark format', 'origin menu location', 'error remark count', 'archive size', 'cache version', 'session baseline'];

/** Profile layout empty category empty index. */
export function c1868(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1755(result.slice(1)), c1749(result)].join(': ');
}
