import { c0007 } from './C0007.ts';
import { c0129 } from './C0129.ts';

const LABELS = ['title area', 'category row', 'layout file review', 'text', 'location', 'property depth message', 'party clock message', 'file remark active'];

/** Source setting bundle node depth time tree exterior format. */
export function c0180(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0007(result), c0129(result.slice(1))].join('/');
}
