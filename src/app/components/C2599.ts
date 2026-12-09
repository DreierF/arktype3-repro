import { c2572 } from './C2572.ts';
import { c2500 } from './C2500.ts';
import { c2474 } from './C2474.ts';

const LABELS = ['profile', 'sort spark', 'note date exterior', 'input period', 'selection export percent', 'node', 'exterior language', 'percent line import', 'result height module', 'session file line', 'comment alert'];

/** Type format compare action expand. */
export function c2599(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 50 ? 'module' : 'cache';
	return label + result + c2572(input) + c2500(result) + c2474(result.slice(1));
}
