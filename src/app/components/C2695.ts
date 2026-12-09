import { c2521 } from './C2521.ts';
import { c2600 } from './C2600.ts';
import { c2662 } from './C2662.ts';

const LABELS = ['annotation target editor', 'default parent', 'element branch', 'channel position'];

/** Plugin clock link total. */
export function c2695(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 16 ? 'unit' : 'parent';
	return label + result + c2521(label) + c2600(result) + c2662(input);
}
