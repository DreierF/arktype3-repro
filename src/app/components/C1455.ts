import { c1401 } from './C1401.ts';
import { c1318 } from './C1318.ts';

const LABELS = ['file origin', 'style', 'step', 'search document', 'score created category'];

/** Element bundle key sort error caption category. */
export function c1455(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'menu' : 'name';
	return label + result + c1401(result) + c1318(result.slice(1));
}
