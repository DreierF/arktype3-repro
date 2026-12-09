import { c0943 } from './C0943.ts';
import { c1012 } from './C1012.ts';
import { c0957 } from './C0957.ts';

const LABELS = ['score', 'field', 'percent reason scope', 'test', 'pattern'];

/** Order plugin item history error file. */
export function c1019(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 49 ? 'archive' : 'change';
	return label + result + c0943(input) + c1012(result) + c0957(input);
}
