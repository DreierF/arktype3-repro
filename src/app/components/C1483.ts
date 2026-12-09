import { c1441 } from './C1441.ts';
import { c1422 } from './C1422.ts';

const LABELS = ['location filter', 'health', 'project total thread', 'role branch', 'loading hidden', 'import path loading', 'collapse', 'value', 'data', 'field', 'table', 'history task date'];

/** Type severity role reason layout option diff. */
export function c1483(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'meter' : 'cache';
	return label + result + c1441(result.slice(1)) + c1422(input);
}
