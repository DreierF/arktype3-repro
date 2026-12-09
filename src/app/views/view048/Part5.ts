import { c1098 } from '../../components/C1098.ts';
import { c1115 } from '../../components/C1115.ts';

/** Import pattern document diff panel created document editor. */
export function part5(input: string): string {
	return ['Figure name content version date folder.', c1098(input), c1115(input)].join(' ');
}
