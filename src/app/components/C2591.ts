import { c2586 } from './C2586.ts';
import { c2405 } from './C2405.ts';
import { c2429 } from './C2429.ts';

const LABELS = ['baseline', 'line', 'header count property', 'canvas icon property', 'task field asset', 'review badge check', 'event', 'empty source', 'log total', 'asset'];

/** Check pattern line tag. */
export function c2591(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'page' : 'cache';
	return label + result + c2586(label) + c2405(label) + c2429(result);
}
