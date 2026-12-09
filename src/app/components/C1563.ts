import { c1466 } from './C1466.ts';
import { c1459 } from './C1459.ts';

const LABELS = ['rule owner height', 'tooltip', 'request', 'scope project'];

/** Party trend change meter identifier state. */
export function c1563(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'header' : 'name';
	return label + result + c1466(input) + c1459(result.slice(1));
}
