import { c1290 } from './C1290.ts';
import { c1333 } from './C1333.ts';
import { c1370 } from './C1370.ts';

const LABELS = ['size sort', 'annotation selection', 'spark', 'request height action'];

/** Line export line. */
export function c1415(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 43 ? 'export' : 'asset';
	return label + result + c1290(input) + c1333(result) + c1370(result);
}
