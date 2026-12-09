import { c2283 } from './C2283.ts';
import { c2314 } from './C2314.ts';

const LABELS = ['range area', 'uptake', 'exterior', 'comment', 'mode archive', 'added active menu', 'request', 'badge reason depth', 'content model step', 'loading origin', 'record', 'info badge'];

/** Item review dashboard data action build file item card. */
export function c2396(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2283(result), c2314(input)].join(' ');
}
