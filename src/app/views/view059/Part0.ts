import { c0161 } from '../../components/C0161.ts';
import { c0631 } from '../../components/C0631.ts';

/** Token input rating data figure. */
export function part0(input: string): string {
	return ['Active added type.', c0161(input), c0631(input)].join('\n');
}
