import { c2063 } from './C2063.ts';
import { c1939 } from './C1939.ts';
import { c2090 } from './C2090.ts';

const LABELS = ['request index', 'depth channel range', 'property', 'review disabled trend', 'icon rating', 'card tooltip report', 'rating', 'badge setting', 'summary type input', 'summary field panel', 'card mode'];

/** History tree directory. */
export function c2135(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 30 ? 'hidden' : 'item';
	return label + result + c2063(result) + c1939(result.slice(1)) + c2090(result);
}
