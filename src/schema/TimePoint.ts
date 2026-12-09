import { type } from 'arktype';
import { parseTimePoint } from '../custom-types/TimePoint.ts';

/** A baseline in the URL, as `timestamp:<ms>`, `revision:<id>` or `baseline:<name>`. */
export const TIME_POINT = type('string').pipe((value, ctx) => {
	const timePoint = parseTimePoint(value);
	if (timePoint === null) {
		return ctx.error('a time point of the form <type>:<value>');
	}
	return timePoint;
});
