import { c2217 } from './C2217.ts';
import { c2371 } from './C2371.ts';

const LABELS = ['card', 'method format duration', 'user', 'area role'];

/** Position asset condition score level sort hidden. */
export function c2415(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 22 ? 'page' : 'health';
	return label + result + c2217(label) + c2371(input);
}
