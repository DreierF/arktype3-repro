import { c0583 } from './C0583.ts';
import { c0624 } from './C0624.ts';

const LABELS = ['description uptake connector', 'dashboard condition', 'thread', 'uptake location tree', 'row marker sort', 'name', 'label trend', 'content position style', 'option bundle key', 'action config'];

/** Module folder option rule area trend cache exterior. */
export function c0700(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0583(label), c0624(input)].join('/');
}
