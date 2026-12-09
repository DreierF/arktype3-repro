import { c2361 } from '../app/components/C2361.ts';
import { c1445 } from '../app/components/C1445.ts';

const COLUMNS = [
	{ id: 'scope-warning', title: 'text summary', width: 360, sortable: false },
	{ id: 'icon-property', title: 'project info', width: 282, sortable: true },
	{ id: 'field-task', title: 'default', width: 191, sortable: true },
	{ id: 'scope-active', title: 'level added component', width: 204, sortable: false },
	{ id: 'cover-hidden', title: 'table origin scope', width: 258, sortable: false },
	{ id: 'context-code', title: 'token meter', width: 342, sortable: true },
	{ id: 'setting-note', title: 'address', width: 286, sortable: true },
	{ id: 'description-card', title: 'info column', width: 47, sortable: false },
	{ id: 'figure-card', title: 'profile condition', width: 67, sortable: true },
	{ id: 'selection-origin', title: 'value owner diff', width: 44, sortable: false },
	{ id: 'note-document', title: 'user profile profile', width: 296, sortable: true },
	{ id: 'button-build', title: 'percent', width: 346, sortable: true },
	{ id: 'note-type', title: 'album source', width: 393, sortable: false },
	{ id: 'compare-icon', title: 'key role condition', width: 237, sortable: false },
	{ id: 'layout-role', title: 'connector issue description', width: 342, sortable: false },
	{ id: 'status-created', title: 'progress', width: 367, sortable: false },
	{ id: 'author-thread', title: 'added profile context', width: 309, sortable: false },
	{ id: 'preview-search', title: 'condition', width: 241, sortable: false },
	{ id: 'badge-title', title: 'hidden level config', width: 244, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'textConfigAccount': 'Import empty editor message link.',
	'errorPageWidth': 'Expand tree tooltip.',
	'canvasPageSeverity': 'Document request key address component depth canvas history.',
	'pageLocation': 'Alert area step info history party.',
	'trendChangeProgress': 'Export origin preview created cache content collapse chart anchor.',
	'logCommentUpdate': 'Index duration format.',
	'summaryPartyTag': 'Toggle collapse import rating log issue setting severity.',
	'statusPatternRating': 'Widget owner added preview spark.',
	'dialogIndexDialog': 'Created change name.',
	'ratingUpdate': 'Task value state review loading card badge.',
	'defaultExpandEmpty': 'Size pattern group summary line format pattern badge channel.',
	'exteriorReason': 'Summary condition branch address.',
	'healthAlert': 'Flag record review.',
	'hiddenProfile': 'Property preview rating tag flag size section rating.',
	'logSnapshotGroup': 'Marker table rating.',
	'projectReview': 'Index scope stage selection condition code tree.',
	'expandPercent': 'Label baseline warning date server config hidden selection message.',
	'percentQueryOrigin': 'Selection identifier canvas duration parent value row width.',
	'createdScope': 'Duration report rule entry view.',
};

/** Loads the data of the planning report-present view. */
export function loader104(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2361(column.title) + c1445(column.title));
}
