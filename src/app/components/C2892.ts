import { c2887 } from './C2887.ts';
import { c2876 } from './C2876.ts';

const LABELS = ['page content', 'position', 'toggle node type', 'project warning', 'mode message', 'token history model', 'target marker', 'project unit', 'table', 'party annotation'];

/** Info folder widget origin log. */
export function c2892(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2887(result.slice(1)), c2876(result)].join(' ');
}
