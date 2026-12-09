import { c2114 } from '../../components/C2114.ts';
import { c0634 } from '../../components/C0634.ts';
import { c0578 } from '../../components/C0578.ts';
import { c0924 } from '../../components/C0924.ts';

/** Error release info. */
export function part1(input: string): string {
	return ['Range text default tag info.', c2114(input), c0634(input), c0578(input), c0924(input)].join('\n');
}
