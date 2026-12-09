import { c2558 } from './C2558.ts';
import { c2529 } from './C2529.ts';
import { c2595 } from './C2595.ts';

const LABELS = ['content value template', 'rating setting party', 'result', 'snapshot', 'alert health', 'column type', 'update', 'file', 'menu profile date', 'album'];

/** Marker parent type. */
export function c2675(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'editor' : 'caption';
	return label + result + c2558(label) + c2529(input) + c2595(result);
}
