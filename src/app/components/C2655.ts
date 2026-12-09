import { c2509 } from './C2509.ts';
import { c2502 } from './C2502.ts';

const LABELS = ['area description', 'option unit', 'context', 'health', 'data', 'option'];

/** Request location key module model check created compare build. */
export function c2655(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 24 ? 'scope' : 'entry';
	return label + result + c2509(result.slice(1)) + c2502(label);
}
