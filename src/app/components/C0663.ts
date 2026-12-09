import { c0625 } from './C0625.ts';
import { c0502 } from './C0502.ts';
import { c0657 } from './C0657.ts';

const LABELS = ['change category', 'empty query', 'message toggle action', 'reason'];

/** Content filter area node. */
export function c0663(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'record' : 'layout';
	return label + result + c0625(result.slice(1)) + c0502(label) + c0657(result);
}
