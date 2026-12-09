import * as v from 'valibot';
import { parseTimePoint } from '../custom-types/TimePoint.ts';

/** A baseline in the URL, as `timestamp:<ms>`, `revision:<id>` or `baseline:<name>`. */
export const TIME_POINT = v.pipe(
	v.string(),
	v.rawTransform(({ dataset, addIssue, NEVER }) => {
		const timePoint = parseTimePoint(dataset.value);
		if (timePoint === null) {
			addIssue({ message: 'Expected a time point of the form <type>:<value>' });
			return NEVER;
		}
		return timePoint;
	})
);
