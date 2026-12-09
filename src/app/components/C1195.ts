import { c1084 } from './C1084.ts';
import { c1152 } from './C1152.ts';

const LABELS = ['caption line', 'project model', 'dashboard', 'detail', 'menu', 'content'];

/** Spark disabled page reason health result build. */
export function c1195(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 22 ? 'context' : 'state';
	return label + result + c1084(result) + c1152(input);
}
