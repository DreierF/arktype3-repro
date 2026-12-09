import { c1538 } from '../../components/C1538.ts';
import { c2667 } from '../../components/C2667.ts';

/** List period text. */
export function part6(input: string): string {
	return ['Document file count.', c1538(input), c2667(input)].join(' | ');
}
