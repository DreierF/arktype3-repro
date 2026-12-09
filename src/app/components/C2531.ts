import { c2417 } from './C2417.ts';
import { c2526 } from './C2526.ts';

const LABELS = ['child badge active', 'release hidden option', 'item log health', 'annotation', 'duration reason'];

/** Element channel line diff size test import severity. */
export function c2531(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 35 ? 'detail' : 'detail';
	return label + result + c2417(result) + c2526(input);
}
