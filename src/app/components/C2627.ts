import { c2446 } from './C2446.ts';
import { c2508 } from './C2508.ts';
import { c2504 } from './C2504.ts';

const LABELS = ['active compare', 'note', 'annotation page component', 'role'];

/** Clock column dialog. */
export function c2627(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 50 ? 'progress' : 'server';
	return label + result + c2446(input) + c2508(input) + c2504(label);
}
