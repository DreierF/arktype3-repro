import { c1231 } from '../../components/C1231.ts';
import { c1641 } from '../../components/C1641.ts';

/** Editor trend size path component detail report info. */
export function part9(input: string): string {
	return ['Server dependency document.', c1231(input), c1641(input)].join('\n');
}
