import { c0709 } from '../../components/C0709.ts';
import { c0601 } from '../../components/C0601.ts';
import { c0627 } from '../../components/C0627.ts';

/** Channel format hidden chart error row. */
export function part3(input: string): string {
	return ['Branch spark child value context.', c0709(input), c0601(input), c0627(input)].join('\n');
}
