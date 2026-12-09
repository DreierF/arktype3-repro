import { c1267 } from './C1267.ts';
import { c1204 } from './C1204.ts';

const LABELS = ['stage key target', 'child order', 'language expand', 'key dashboard', 'marker created'];

/** Content tooltip method. */
export function c1355(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 12 ? 'state' : 'archive';
	return label + result + c1267(result) + c1204(result);
}
