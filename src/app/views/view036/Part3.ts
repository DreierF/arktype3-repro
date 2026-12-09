import { c2303 } from '../../components/C2303.ts';
import { c0535 } from '../../components/C0535.ts';
import { c0741 } from '../../components/C0741.ts';
import { c1994 } from '../../components/C1994.ts';

/** Role order selection count clock alert severity. */
export function part3(input: string): string {
	return ['Toggle request name entry.', c2303(input), c0535(input), c0741(input), c1994(input)].join(' | ');
}
