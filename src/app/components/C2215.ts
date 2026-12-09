import { c2199 } from './C2199.ts';
import { c2137 } from './C2137.ts';

const LABELS = ['author', 'chart model', 'document path alert', 'selection', 'search', 'canvas', 'issue check card', 'loading', 'depth unit', 'address expand', 'cover stage'];

/** Dependency session step build column comment component toggle annotation. */
export function c2215(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 21 ? 'issue' : 'index';
	return label + result + c2199(label) + c2137(input);
}
