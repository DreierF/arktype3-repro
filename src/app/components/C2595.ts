import { c2404 } from './C2404.ts';
import { c2402 } from './C2402.ts';

const LABELS = ['revision', 'diff log', 'change archive property', 'disabled note config', 'child tree', 'task', 'compare author field'];

/** Summary author report state filter cover child section condition. */
export function c2595(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 38 ? 'result' : 'health';
	return label + result + c2404(result.slice(1)) + c2402(input);
}
