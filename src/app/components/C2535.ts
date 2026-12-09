import { c2349 } from './C2349.ts';
import { c2434 } from './C2434.ts';

const LABELS = ['event limit figure', 'snapshot', 'channel summary annotation', 'child key baseline', 'author count', 'parent exterior', 'name type mode', 'album thread', 'user field row'];

/** Group method file event filter user target. */
export function c2535(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 12 ? 'source' : 'selection';
	return label + result + c2349(result.slice(1)) + c2434(result);
}
