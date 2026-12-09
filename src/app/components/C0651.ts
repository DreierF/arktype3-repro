import { c0548 } from './C0548.ts';
import { c0530 } from './C0530.ts';

const LABELS = ['panel', 'reason default level', 'button page date', 'user'];

/** Record reason context section. */
export function c0651(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 20 ? 'content' : 'trend';
	return label + result + c0548(label) + c0530(input);
}
