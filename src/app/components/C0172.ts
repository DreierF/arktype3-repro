import { c0000 } from './C0000.ts';

const LABELS = ['section warning date', 'collapse alert', 'data identifier list', 'profile created option', 'module area', 'parent', 'context baseline album', 'task active', 'info alert file', 'message', 'tree element style'];

/** Request target collapse party. */
export function c0172(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(input)].join(' ');
}
