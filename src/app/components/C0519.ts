import { c0493 } from './C0493.ts';
import { c0503 } from './C0503.ts';

const LABELS = ['status', 'section', 'height', 'source baseline', 'cache node type', 'empty', 'component input', 'mode archive default', 'action', 'score directory item', 'owner card status'];

/** Header toggle date line. */
export function c0519(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'uptake' : 'loading';
	return label + result + c0493(result) + c0503(result.slice(1));
}
