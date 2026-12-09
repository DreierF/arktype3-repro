import { c0852 } from '../../components/C0852.ts';
import { c0422 } from '../../components/C0422.ts';
import { c2404 } from '../../components/C2404.ts';

/** Style origin mode format caption menu layout. */
export function part2(input: string): string {
	return ['Warning config created type.', c0852(input), c0422(input), c2404(input)].join(' | ');
}
