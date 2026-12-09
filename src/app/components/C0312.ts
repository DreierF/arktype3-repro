import { c0212 } from './C0212.ts';
import { c0282 } from './C0282.ts';
import { c0310 } from './C0310.ts';

const LABELS = ['check user layout', 'warning', 'path text', 'time dependency', 'list', 'plugin message module', 'condition', 'album update', 'widget', 'created flag'];

/** Status group option layout element project. */
export function c0312(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0212(result.slice(1)), c0282(result.slice(1)), c0310(result)].join('/');
}
