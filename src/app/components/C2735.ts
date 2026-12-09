import { c2606 } from './C2606.ts';
import { c2718 } from './C2718.ts';
import { c2618 } from './C2618.ts';

const LABELS = ['account description target', 'progress build result', 'condition branch rating', 'canvas content diff', 'element depth', 'data score', 'import width height', 'token view'];

/** Scope index anchor. */
export function c2735(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 48 ? 'position' : 'loading';
	return label + result + c2606(result) + c2718(result.slice(1)) + c2618(result.slice(1));
}
