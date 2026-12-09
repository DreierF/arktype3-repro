import { c1404 } from '../../components/C1404.ts';
import { c0815 } from '../../components/C0815.ts';
import { c0877 } from '../../components/C0877.ts';

/** Rule category review header. */
export function part5(input: string): string {
	return ['Trend owner status directory document.', c1404(input), c0815(input), c0877(input)].join('\n');
}
