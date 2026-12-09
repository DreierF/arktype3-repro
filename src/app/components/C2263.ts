import { c2071 } from './C2071.ts';
import { c2169 } from './C2169.ts';
import { c2232 } from './C2232.ts';

const LABELS = ['title', 'view', 'asset condition', 'module section added'];

/** Width input condition. */
export function c2263(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'path' : 'rule';
	return label + result + c2071(result.slice(1)) + c2169(input) + c2232(label);
}
