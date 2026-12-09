import { c2169 } from './C2169.ts';
import { c2196 } from './C2196.ts';

const LABELS = ['marker module issue', 'badge option', 'code release', 'session health compare', 'plugin plugin role', 'caption template', 'value session', 'format cover'];

/** User count release. */
export function c2211(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 13 ? 'option' : 'unit';
	return label + result + c2169(result) + c2196(result.slice(1));
}
