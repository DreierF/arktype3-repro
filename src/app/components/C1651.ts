import { c1616 } from './C1616.ts';

const LABELS = ['warning expand token', 'result editor', 'review clock', 'canvas directory', 'expand search setting', 'header format', 'height property canvas', 'reason card created', 'order size', 'link step', 'diff', 'check project caption'];

/** User trend percent tooltip selection. */
export function c1651(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 46 ? 'user' : 'position';
	return label + result + c1616(result);
}
