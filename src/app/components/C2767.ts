import { c2634 } from './C2634.ts';
import { c2691 } from './C2691.ts';

const LABELS = ['profile annotation', 'component', 'section reason', 'report', 'child card count'];

/** Anchor error update name comment mode model. */
export function c2767(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 14 ? 'link' : 'menu';
	return label + result + c2634(label) + c2691(result);
}
