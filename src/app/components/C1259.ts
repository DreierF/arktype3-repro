import { c1238 } from './C1238.ts';
import { c1145 } from './C1145.ts';

const LABELS = ['value editor', 'value', 'target snapshot', 'profile rule rule', 'empty'];

/** Level tree size group type text. */
export function c1259(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 30 ? 'alert' : 'name';
	return label + result + c1238(label) + c1145(result.slice(1));
}
