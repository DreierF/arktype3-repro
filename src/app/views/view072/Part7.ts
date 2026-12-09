import { c1285 } from '../../components/C1285.ts';
import { c1461 } from '../../components/C1461.ts';
import { c0068 } from '../../components/C0068.ts';

/** Scope profile collapse remark filter. */
export function part7(input: string): string {
	return ['Document type role role issue.', c1285(input), c1461(input), c0068(input)].join(' | ');
}
