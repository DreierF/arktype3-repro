import { c0520 } from './C0520.ts';
import { c0586 } from './C0586.ts';

const LABELS = ['toggle', 'width', 'score parent mode', 'uptake pattern', 'baseline', 'badge tree token', 'range release dashboard', 'data', 'revision figure rating', 'created trend', 'element revision time'];

/** Toggle token width config level table. */
export function c0631(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 18 ? 'position' : 'total';
	return label + result + c0520(result) + c0586(input);
}
