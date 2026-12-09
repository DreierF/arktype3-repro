import { c1365 } from './C1365.ts';
import { c1368 } from './C1368.ts';
import { c1337 } from './C1337.ts';

const LABELS = ['author', 'health project', 'figure', 'check', 'table trend', 'tag search release', 'compare', 'figure change input'];

/** Setting setting child text snapshot module status project remark. */
export function c1500(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1365(label), c1368(label), c1337(label)].join(' ');
}
