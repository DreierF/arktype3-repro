import { c2286 } from './C2286.ts';
import { c2235 } from './C2235.ts';

const LABELS = ['annotation note', 'page error', 'review address property', 'origin', 'percent', 'toggle unit state', 'reason'];

/** Editor identifier progress filter module thread source server. */
export function c2383(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 42 ? 'warning' : 'created';
	return label + result + c2286(input) + c2235(result);
}
