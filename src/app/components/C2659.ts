import { c2506 } from './C2506.ts';
import { c2654 } from './C2654.ts';
import { c2656 } from './C2656.ts';

const LABELS = ['report field diff', 'row history hidden', 'module width state', 'period parent', 'collapse progress log', 'loading empty', 'status label canvas', 'task order', 'section panel', 'path', 'tree'];

/** Width test range. */
export function c2659(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 13 ? 'session' : 'collapse';
	return label + result + c2506(label) + c2654(input) + c2656(label);
}
