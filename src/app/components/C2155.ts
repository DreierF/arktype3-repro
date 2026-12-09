import { c2113 } from './C2113.ts';
import { c2015 } from './C2015.ts';

const LABELS = ['duration dashboard link', 'reason', 'loading', 'model parent row', 'data mode', 'channel location'];

/** Dialog code text field list. */
export function c2155(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'plugin' : 'item';
	return label + result + c2113(label) + c2015(label);
}
