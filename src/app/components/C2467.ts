import { c2316 } from './C2316.ts';
import { c2452 } from './C2452.ts';
import { c2350 } from './C2350.ts';

const LABELS = ['group', 'column created', 'state', 'empty method meter', 'dashboard element index', 'warning'];

/** Rating author language description. */
export function c2467(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 49 ? 'view' : 'input';
	return label + result + c2316(input) + c2452(result) + c2350(result.slice(1));
}
