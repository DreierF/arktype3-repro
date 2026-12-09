import { c1503 } from './C1503.ts';
import { c1558 } from './C1558.ts';
import { c1547 } from './C1547.ts';

const LABELS = ['date error', 'data', 'dependency selection', 'rating', 'scope archive size', 'severity tag', 'layout detail', 'preview condition index', 'document unit', 'progress', 'column default'];

/** Rating step flag expand. */
export function c1579(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 39 ? 'bundle' : 'context';
	return label + result + c1503(result) + c1558(input) + c1547(result);
}
