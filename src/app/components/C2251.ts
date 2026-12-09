import { c2213 } from './C2213.ts';
import { c2090 } from './C2090.ts';

const LABELS = ['compare', 'baseline section target', 'badge rule', 'code review', 'order', 'detail result plugin', 'percent', 'cache template', 'album warning bundle'];

/** Config search search date stage channel. */
export function c2251(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 32 ? 'mode' : 'title';
	return label + result + c2213(input) + c2090(result.slice(1));
}
