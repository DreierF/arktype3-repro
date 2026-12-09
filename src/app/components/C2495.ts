import { c2305 } from './C2305.ts';

const LABELS = ['expand hidden hidden', 'compare', 'section language', 'size state', 'review project result', 'property description', 'header card'];

/** Unit button icon range uptake. */
export function c2495(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 34 ? 'progress' : 'title';
	return label + result + c2305(input);
}
