import { c2154 } from './C2154.ts';
import { c2274 } from './C2274.ts';

const LABELS = ['text step', 'status', 'log', 'section setting data', 'summary report spark', 'sort bundle'];

/** Stage user tag connector width change. */
export function c2319(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'import' : 'request';
	return label + result + c2154(input) + c2274(label);
}
