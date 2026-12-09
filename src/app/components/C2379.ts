import { c2205 } from './C2205.ts';
import { c2235 } from './C2235.ts';
import { c2191 } from './C2191.ts';

const LABELS = ['rating test', 'option widget default', 'event view default', 'identifier language language', 'result score total'];

/** Mode issue issue category rule clock import. */
export function c2379(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 10 ? 'date' : 'clock';
	return label + result + c2205(result) + c2235(result) + c2191(result.slice(1));
}
