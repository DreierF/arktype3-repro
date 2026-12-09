import { c1009 } from './C1009.ts';
import { c0883 } from './C0883.ts';
import { c0952 } from './C0952.ts';

const LABELS = ['task', 'check rating note', 'status view', 'index property mode'];

/** Template result server identifier module profile account. */
export function c1011(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 15 ? 'component' : 'order';
	return label + result + c1009(label) + c0883(result.slice(1)) + c0952(result);
}
