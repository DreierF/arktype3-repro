import { c2387 } from './C2387.ts';
import { c2520 } from './C2520.ts';

const LABELS = ['annotation active option', 'score', 'server', 'option', 'query count', 'severity'];

/** Summary request loading added branch. */
export function c2583(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'tree' : 'connector';
	return label + result + c2387(label) + c2520(result.slice(1));
}
