import { c2043 } from './C2043.ts';
import { c2108 } from './C2108.ts';
import { c2073 } from './C2073.ts';

const LABELS = ['filter', 'figure', 'stage message project', 'profile owner target', 'title annotation', 'stage change section', 'session card reason', 'level', 'step stage history', 'log server', 'position', 'bundle date'];

/** Pattern file language alert link hidden description icon. */
export function c2144(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2043(result.slice(1)), c2108(result.slice(1)), c2073(input)].join('-');
}
