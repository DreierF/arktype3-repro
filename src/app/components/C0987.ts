import { c0859 } from './C0859.ts';
import { c0975 } from './C0975.ts';

const LABELS = ['trend total', 'panel created', 'total', 'data meter card'];

/** Spark report figure task button menu widget. */
export function c0987(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 36 ? 'identifier' : 'pattern';
	return label + result + c0859(input) + c0975(result);
}
