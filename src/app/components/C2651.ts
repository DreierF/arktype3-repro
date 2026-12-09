import { c2550 } from './C2550.ts';

const LABELS = ['action result child', 'level uptake', 'party', 'position cover', 'path disabled spark', 'channel method source', 'value', 'period', 'author input revision'];

/** Export badge spark view baseline expand button anchor label. */
export function c2651(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 19 ? 'section' : 'collapse';
	return label + result + c2550(label);
}
