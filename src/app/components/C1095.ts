import { c1075 } from './C1075.ts';
import { c0980 } from './C0980.ts';
import { c0991 } from './C0991.ts';

const LABELS = ['button health', 'description search compare', 'change severity import', 'hidden', 'tooltip context'];

/** Toggle directory label preview. */
export function c1095(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'group' : 'percent';
	return label + result + c1075(input) + c0980(label) + c0991(label);
}
