import { c1524 } from './C1524.ts';
import { c1588 } from './C1588.ts';

const LABELS = ['comment figure', 'export menu', 'selection language test', 'role baseline summary', 'index'];

/** Stage baseline import code. */
export function c1656(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 44) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1524(input), c1588(label)].join('-');
}
