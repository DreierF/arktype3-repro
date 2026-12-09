import { c2277 } from './C2277.ts';
import { c2101 } from './C2101.ts';
import { c2125 } from './C2125.ts';

const LABELS = ['progress score', 'row query child', 'style trend account', 'model', 'target title', 'column', 'badge', 'stage'];

/** Limit duration diff context content revision anchor icon. */
export function c2283(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'panel' : 'compare';
	return label + result + c2277(label) + c2101(result.slice(1)) + c2125(result.slice(1));
}
