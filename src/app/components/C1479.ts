import { c1348 } from './C1348.ts';
import { c1453 } from './C1453.ts';
import { c1316 } from './C1316.ts';

const LABELS = ['format export', 'build', 'collapse property page', 'note target', 'disabled error', 'history server', 'comment', 'role message', 'identifier date', 'comment note user', 'exterior'];

/** Canvas input time period category. */
export function c1479(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'connector' : 'state';
	return label + result + c1348(input) + c1453(result) + c1316(result.slice(1));
}
