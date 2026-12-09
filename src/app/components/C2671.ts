import { c2631 } from './C2631.ts';
import { c2481 } from './C2481.ts';
import { c2625 } from './C2625.ts';

const LABELS = ['owner score result', 'record button', 'address session action', 'filter compare rule', 'pattern tree dashboard'];

/** Cache score clock level view height branch limit summary. */
export function c2671(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 13 ? 'report' : 'category';
	return label + result + c2631(input) + c2481(result.slice(1)) + c2625(label);
}
