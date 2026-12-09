import { c2683 } from './C2683.ts';

const LABELS = ['version comment', 'time meter', 'link duration', 'button', 'info', 'project', 'default', 'value context hidden', 'header address', 'menu'];

/** Page anchor rule loading mode key. */
export function c2852(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2683(result.slice(1))].join('-');
}
