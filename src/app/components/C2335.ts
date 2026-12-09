import { c2153 } from './C2153.ts';
import { c2157 } from './C2157.ts';
import { c2214 } from './C2214.ts';

const LABELS = ['dashboard state', 'compare field', 'child stage', 'widget server', 'limit icon', 'build', 'trend project spark', 'percent format'];

/** Empty trend format range preview channel mode data. */
export function c2335(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 39 ? 'history' : 'count';
	return label + result + c2153(input) + c2157(label) + c2214(result.slice(1));
}
