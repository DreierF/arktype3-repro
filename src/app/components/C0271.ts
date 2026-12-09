import { c0084 } from './C0084.ts';

const LABELS = ['document annotation', 'archive level', 'level column', 'section', 'location event directory'];

/** Spark role review action query list change info. */
export function c0271(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 32 ? 'directory' : 'connector';
	return label + result + c0084(label);
}
