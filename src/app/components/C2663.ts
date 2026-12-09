import { c2536 } from './C2536.ts';
import { c2606 } from './C2606.ts';
import { c2566 } from './C2566.ts';

const LABELS = ['limit source state', 'sort disabled size', 'owner', 'check score build', 'import', 'marker', 'unit', 'detail content', 'label state', 'range', 'cache path', 'level'];

/** Annotation warning plugin spark info anchor score. */
export function c2663(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'duration' : 'file';
	return label + result + c2536(result.slice(1)) + c2606(label) + c2566(result.slice(1));
}
