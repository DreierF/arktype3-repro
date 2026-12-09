import { c1500 } from './C1500.ts';
import { c1436 } from './C1436.ts';

const LABELS = ['address style list', 'event dashboard table', 'step connector', 'module', 'width build import', 'element parent format', 'config', 'message preview', 'flag spark'];

/** Party spark test. */
export function c1584(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 78) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1500(result.slice(1)), c1436(result.slice(1))].join(' ');
}
