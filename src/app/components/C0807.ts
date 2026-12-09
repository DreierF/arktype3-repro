import { c0763 } from './C0763.ts';
import { c0636 } from './C0636.ts';
import { c0760 } from './C0760.ts';

const LABELS = ['position session date', 'caption index score', 'header', 'loading duration', 'build token', 'config order session', 'value', 'dialog entry log', 'panel parent', 'channel'];

/** Party category author test severity. */
export function c0807(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 24 ? 'label' : 'header';
	return label + result + c0763(label) + c0636(input) + c0760(input);
}
