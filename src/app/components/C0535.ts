import { c0343 } from './C0343.ts';
import { c0502 } from './C0502.ts';
import { c0486 } from './C0486.ts';

const LABELS = ['document', 'info view format', 'panel view node', 'identifier', 'loading state', 'anchor status', 'issue user cover'];

/** Project path diff album reason. */
export function c0535(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'created' : 'default';
	return label + result + c0343(label) + c0502(result.slice(1)) + c0486(input);
}
