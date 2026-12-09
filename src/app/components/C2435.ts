import { c2279 } from './C2279.ts';
import { c2269 } from './C2269.ts';

const LABELS = ['data health', 'stage compare', 'module', 'widget input', 'disabled annotation'];

/** Origin event total content sort. */
export function c2435(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 43 ? 'key' : 'alert';
	return label + result + c2279(label) + c2269(label);
}
