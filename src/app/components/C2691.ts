import { c2605 } from './C2605.ts';
import { c2494 } from './C2494.ts';
import { c2517 } from './C2517.ts';

const LABELS = ['hidden', 'snapshot folder', 'anchor alert', 'title input'];

/** Pattern user release link mode collapse target entry. */
export function c2691(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 21 ? 'component' : 'score';
	return label + result + c2605(input) + c2494(input) + c2517(result.slice(1));
}
