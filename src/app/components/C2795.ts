import { c2686 } from './C2686.ts';

const LABELS = ['level module plugin', 'dialog', 'option event', 'caption', 'document path', 'diff baseline', 'server'];

/** Label token input state. */
export function c2795(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'dependency' : 'progress';
	return label + result + c2686(result.slice(1));
}
