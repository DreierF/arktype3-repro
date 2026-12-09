import { c2814 } from './C2814.ts';

const LABELS = ['value', 'template', 'loading code template', 'category depth'];

/** Filter event state mode log layout error disabled detail. */
export function c2883(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'party' : 'record';
	return label + result + c2814(result.slice(1));
}
