import { c2724 } from './C2724.ts';
import { c2735 } from './C2735.ts';
import { c2751 } from './C2751.ts';

const LABELS = ['owner identifier', 'branch', 'directory', 'width', 'path', 'cover issue language', 'target', 'expand period', 'revision limit', 'report table'];

/** Limit name account account compare badge. */
export function c2887(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 23 ? 'level' : 'request';
	return label + result + c2724(result.slice(1)) + c2735(result.slice(1)) + c2751(input);
}
