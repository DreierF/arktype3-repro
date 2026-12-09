import { c2743 } from './C2743.ts';
import { c2790 } from './C2790.ts';

const LABELS = ['filter toggle party', 'entry connector party', 'trend button state', 'link element', 'identifier role severity', 'tooltip path', 'annotation period', 'detail badge setting'];

/** Level page exterior unit error role figure. */
export function c2807(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 41 ? 'entry' : 'tag';
	return label + result + c2743(label) + c2790(result);
}
