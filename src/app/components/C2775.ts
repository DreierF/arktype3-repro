import { c2770 } from './C2770.ts';
import { c2576 } from './C2576.ts';
import { c2754 } from './C2754.ts';

const LABELS = ['marker view target', 'expand style condition', 'collapse module', 'thread album', 'clock diff rating', 'hidden', 'error cover', 'review plugin'];

/** Template type release error warning author account child. */
export function c2775(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 40 ? 'compare' : 'depth';
	return label + result + c2770(result) + c2576(input) + c2754(input);
}
