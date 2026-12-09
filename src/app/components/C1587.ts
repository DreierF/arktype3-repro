import { c1410 } from './C1410.ts';
import { c1562 } from './C1562.ts';

const LABELS = ['layout info', 'document canvas', 'severity cover', 'revision page cover', 'range depth alert', 'preview', 'cover result', 'collapse', 'exterior title warning', 'dialog chart', 'bundle'];

/** Height issue limit percent meter pattern caption language. */
export function c1587(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'origin' : 'revision';
	return label + result + c1410(result.slice(1)) + c1562(result);
}
