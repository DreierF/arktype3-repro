import { c1321 } from './C1321.ts';
import { c1314 } from './C1314.ts';

const LABELS = ['session', 'log element cover', 'import category', 'plugin', 'directory editor', 'label order', 'source', 'address change'];

/** Option revision module. */
export function c1448(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1321(result), c1314(input)].join(' ');
}
