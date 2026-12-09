import { c0399 } from './C0399.ts';

const LABELS = ['position language format', 'method comment session', 'label bundle preview', 'severity', 'action list', 'location'];

/** Text list detail trend anchor step property order table. */
export function c0459(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 46 ? 'type' : 'index';
	return label + result + c0399(result);
}
