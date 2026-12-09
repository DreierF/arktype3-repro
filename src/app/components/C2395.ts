import { c2226 } from './C2226.ts';
import { c2283 } from './C2283.ts';
import { c2329 } from './C2329.ts';

const LABELS = ['release', 'caption input branch', 'context check', 'check severity', 'meter size result', 'style', 'icon count'];

/** Input component code check. */
export function c2395(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'menu' : 'error';
	return label + result + c2226(input) + c2283(result) + c2329(result);
}
