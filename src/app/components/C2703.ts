import { c2516 } from './C2516.ts';
import { c2540 } from './C2540.ts';

const LABELS = ['pattern description pattern', 'figure thread result', 'spark card', 'selection date', 'health widget parent', 'data', 'token chart language', 'group node'];

/** Step role trend owner account result search card. */
export function c2703(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 39 ? 'unit' : 'unit';
	return label + result + c2516(result.slice(1)) + c2540(result.slice(1));
}
