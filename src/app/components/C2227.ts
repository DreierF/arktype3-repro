import { c2043 } from './C2043.ts';
import { c2062 } from './C2062.ts';

const LABELS = ['build cache', 'scope dashboard', 'model alert data', 'plugin compare change', 'user hidden spark', 'thread context list', 'rule channel dependency', 'result plugin index', 'review spark duration'];

/** Section label tooltip owner. */
export function c2227(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'chart' : 'step';
	return label + result + c2043(result.slice(1)) + c2062(result.slice(1));
}
