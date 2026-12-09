import { c0030 } from '../../components/C0030.ts';
import { c2351 } from '../../components/C2351.ts';
import { c1890 } from '../../components/C1890.ts';
import { c1820 } from '../../components/C1820.ts';

/** Bundle canvas diff. */
export function part5(input: string): string {
	return ['Baseline issue chart item file.', c0030(input), c2351(input), c1890(input), c1820(input)].join(' ');
}
