import { c0706 } from './C0706.ts';
import { c0730 } from './C0730.ts';

const LABELS = ['comment dependency', 'status text', 'entry title role', 'path', 'category', 'spark path search', 'card', 'area', 'release', 'dialog', 'version tooltip option'];

/** Owner anchor element tooltip. */
export function c0827(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 44 ? 'location' : 'unit';
	return label + result + c0706(result) + c0730(result);
}
