import { c0134 } from './C0134.ts';
import { c0156 } from './C0156.ts';

const LABELS = ['setting', 'header', 'property step', 'rule total', 'version', 'trend limit type', 'line identifier', 'height', 'content log depth', 'cover annotation'];

/** Toggle template width. */
export function c0263(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 37 ? 'query' : 'table';
	return label + result + c0134(label) + c0156(result);
}
