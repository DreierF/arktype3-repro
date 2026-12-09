import { c0178 } from './C0178.ts';
import { c0305 } from './C0305.ts';

const LABELS = ['layout icon', 'bundle list', 'icon expand', 'tree card target', 'button', 'mode', 'marker', 'label', 'format rule scope'];

/** Preview content style. */
export function c0319(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 50 ? 'change' : 'duration';
	return label + result + c0178(label) + c0305(input);
}
