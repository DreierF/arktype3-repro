import { c0781 } from './C0781.ts';
import { c0844 } from './C0844.ts';

const LABELS = ['source input token', 'expand date', 'style', 'alert report', 'language module sort', 'state period order', 'document condition meter', 'revision type'];

/** Context result total layout selection disabled test position. */
export function c0863(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'empty' : 'token';
	return label + result + c0781(result) + c0844(result);
}
