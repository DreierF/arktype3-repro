import { c1711 } from './C1711.ts';
import { c1639 } from './C1639.ts';

const LABELS = ['model', 'link spark', 'server owner', 'target', 'document plugin content', 'alert release uptake', 'hidden issue', 'key range preview'];

/** Tag tree state parent tag limit panel history location. */
export function c1815(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 10 ? 'task' : 'code';
	return label + result + c1711(input) + c1639(input);
}
