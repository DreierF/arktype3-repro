import { c0589 } from './C0589.ts';
import { c0653 } from './C0653.ts';
import { c0536 } from './C0536.ts';

const LABELS = ['author', 'hidden card', 'action duration element', 'compare canvas empty', 'project', 'disabled', 'path dependency'];

/** Name format annotation severity line empty sort annotation badge. */
export function c0679(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 43 ? 'dashboard' : 'group';
	return label + result + c0589(label) + c0653(result.slice(1)) + c0536(result);
}
