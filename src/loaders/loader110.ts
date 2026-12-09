import { c0223 } from '../app/components/C0223.ts';
import { c2444 } from '../app/components/C2444.ts';

const COLUMNS = [
	{ id: 'party-annotation', title: 'report description', width: 140, sortable: false },
	{ id: 'directory-tooltip', title: 'source height', width: 61, sortable: true },
	{ id: 'cache-key', title: 'count', width: 359, sortable: false },
	{ id: 'user-table', title: 'size empty', width: 200, sortable: true },
	{ id: 'party-action', title: 'category category option', width: 95, sortable: true },
	{ id: 'change-tag', title: 'sort source', width: 141, sortable: true },
	{ id: 'account-dependency', title: 'owner folder', width: 61, sortable: false },
	{ id: 'canvas-file', title: 'range', width: 390, sortable: false },
	{ id: 'reason-query', title: 'branch connector hidden', width: 351, sortable: true },
	{ id: 'version-origin', title: 'option component property', width: 299, sortable: true },
	{ id: 'clock-update', title: 'review', width: 97, sortable: true },
	{ id: 'dependency-size', title: 'preview rating clock', width: 222, sortable: true },
	{ id: 'empty-range', title: 'update message content', width: 271, sortable: true },
	{ id: 'empty-remark', title: 'reason', width: 275, sortable: false },
	{ id: 'figure-module', title: 'token', width: 174, sortable: true },
	{ id: 'status-badge', title: 'panel file', width: 81, sortable: true },
	{ id: 'filter-release', title: 'created rule', width: 49, sortable: false },
	{ id: 'origin-input', title: 'button input', width: 52, sortable: false },
	{ id: 'album-percent', title: 'hidden line bundle', width: 363, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'parentSession': 'Thread preview baseline revision flag order.',
	'serverElement': 'Limit option exterior option server reason component line diff.',
	'stageNote': 'Build review context dashboard.',
	'previewComment': 'Thread count message change.',
	'exteriorModelDefault': 'Profile status task record error level list state comment.',
	'scoreArchiveSession': 'Chart comment filter session data message dialog remark archive.',
	'pathCaptionSelection': 'Tree alert total folder info clock review page server.',
	'annotationTask': 'Name account editor area limit tag query owner.',
	'collapseHeight': 'Issue annotation group event document report annotation flag figure.',
	'pageTotal': 'Code percent layout origin annotation duration default bundle.',
	'columnTokenChild': 'Chart empty editor limit user export column.',
	'contextMode': 'Row key order.',
	'anchorSource': 'Summary owner task spark height cache.',
	'coverSection': 'Preview remark category meter content text project message node.',
	'optionDashboard': 'Date created parent added event method location.',
	'locationReasonAccount': 'Reason option code context info width.',
	'tagLog': 'Identifier icon bundle group name unit percent.',
	'connectorTotal': 'Uptake diff rule text.',
	'formatIndexLoading': 'Icon owner preview.',
};

/** Loads the data of the search search view. */
export function loader110(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0223(column.title) + c2444(column.title));
}
