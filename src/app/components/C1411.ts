import { c1375 } from './C1375.ts';
import { c1238 } from './C1238.ts';
import { c1329 } from './C1329.ts';

const LABELS = ['key', 'review test', 'icon alert', 'input', 'trend', 'method snapshot', 'style', 'snapshot status user', 'time archive line', 'mode'];

/** Rule folder config depth. */
export function c1411(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 33 ? 'element' : 'log';
	return label + result + c1375(input) + c1238(result) + c1329(result.slice(1));
}
