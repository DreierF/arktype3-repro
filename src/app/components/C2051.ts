import { c1854 } from './C1854.ts';
import { c1990 } from './C1990.ts';

const LABELS = ['anchor', 'count', 'stage path', 'query page', 'detail', 'unit', 'date marker height', 'directory log', 'code size'];

/** Baseline sort dependency style date task info asset. */
export function c2051(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 30 ? 'check' : 'error';
	return label + result + c1854(result) + c1990(result.slice(1));
}
