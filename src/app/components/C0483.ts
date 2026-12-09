import { c0331 } from './C0331.ts';
import { c0427 } from './C0427.ts';
import { c0376 } from './C0376.ts';

const LABELS = ['toggle author', 'build', 'limit', 'location', 'plugin period', 'path value', 'request', 'build condition', 'toggle input'];

/** Config list uptake category. */
export function c0483(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 44 ? 'data' : 'step';
	return label + result + c0331(result) + c0427(result) + c0376(result.slice(1));
}
