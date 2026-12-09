import { c2362 } from './C2362.ts';
import { c2389 } from './C2389.ts';
import { c2269 } from './C2269.ts';

const LABELS = ['figure width project', 'line comment title', 'author dashboard export', 'title', 'input', 'created'];

/** Child created width. */
export function c2423(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 39 ? 'update' : 'folder';
	return label + result + c2362(input) + c2389(result.slice(1)) + c2269(result.slice(1));
}
