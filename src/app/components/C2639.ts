import { c2528 } from './C2528.ts';

const LABELS = ['page exterior language', 'menu child', 'level check test', 'unit module step', 'address menu session', 'score empty', 'change compare thread', 'sort identifier category', 'option pattern', 'change anchor', 'config', 'release'];

/** Active percent time text. */
export function c2639(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 33 ? 'duration' : 'content';
	return label + result + c2528(label);
}
