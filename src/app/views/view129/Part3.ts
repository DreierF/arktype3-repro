import { c0433 } from '../../components/C0433.ts';
import { c1907 } from '../../components/C1907.ts';
import { c1559 } from '../../components/C1559.ts';
import { c2167 } from '../../components/C2167.ts';

/** Role issue icon selection. */
export function part3(input: string): string {
	return ['Child release role.', c0433(input), c1907(input), c1559(input), c2167(input)].join(' | ');
}
