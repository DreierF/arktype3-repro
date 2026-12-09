import { c0769 } from './C0769.ts';
import { c0744 } from './C0744.ts';

const LABELS = ['canvas rule user', 'bundle', 'asset', 'cache', 'date card warning', 'title dependency', 'language', 'name button'];

/** Date model tooltip uptake info event created card. */
export function c0792(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0769(result.slice(1)), c0744(label)].join(' ');
}
