import { c1403 } from '../../components/C1403.ts';
import { c0011 } from '../../components/C0011.ts';
import { c0264 } from '../../components/C0264.ts';

/** Build record report. */
export function part2(input: string): string {
	return ['Folder tree mode node rating created.', c1403(input), c0011(input), c0264(input)].join('\n');
}
