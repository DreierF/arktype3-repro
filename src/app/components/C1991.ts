import { c1831 } from './C1831.ts';
import { c1947 } from './C1947.ts';
import { c1906 } from './C1906.ts';

const LABELS = ['exterior added', 'history alert plugin', 'alert', 'duration empty', 'uptake', 'archive panel exterior', 'time limit bundle', 'level task'];

/** Export document tag empty active default text baseline option. */
export function c1991(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 10 ? 'depth' : 'position';
	return label + result + c1831(result.slice(1)) + c1947(input) + c1906(label);
}
