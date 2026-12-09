import { c1690 } from '../app/components/C1690.ts';
import { c1269 } from '../app/components/C1269.ts';

const COLUMNS = [
	{ id: 'pattern-condition', title: 'clock compare style', width: 387, sortable: true },
	{ id: 'parent-header', title: 'text', width: 250, sortable: false },
	{ id: 'profile-test', title: 'cover', width: 270, sortable: false },
	{ id: 'depth-anchor', title: 'height project context', width: 209, sortable: true },
	{ id: 'context-order', title: 'history value unit', width: 105, sortable: true },
	{ id: 'dependency-toggle', title: 'clock disabled file', width: 295, sortable: false },
	{ id: 'clock-connector', title: 'sort column', width: 196, sortable: false },
	{ id: 'hidden-duration', title: 'origin entry', width: 205, sortable: false },
	{ id: 'folder-task', title: 'label model scope', width: 40, sortable: true },
	{ id: 'marker-category', title: 'panel header total', width: 171, sortable: false },
	{ id: 'archive-document', title: 'language token uptake', width: 64, sortable: true },
	{ id: 'channel-report', title: 'bundle', width: 197, sortable: false },
	{ id: 'health-component', title: 'session progress', width: 151, sortable: false },
	{ id: 'target-expand', title: 'path tree', width: 352, sortable: false },
	{ id: 'toggle-parent', title: 'duration', width: 295, sortable: true },
	{ id: 'list-address', title: 'pattern period', width: 347, sortable: true },
	{ id: 'setting-alert', title: 'info', width: 72, sortable: false },
	{ id: 'button-user', title: 'figure severity type', width: 101, sortable: true },
	{ id: 'bundle-alert', title: 'key alert origin', width: 350, sortable: false },
	{ id: 'party-context', title: 'total', width: 258, sortable: true },
	{ id: 'warning-condition', title: 'uptake detail', width: 382, sortable: false },
	{ id: 'release-info', title: 'panel comment location', width: 389, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'modeDetail': 'Selection value state depth anchor link version build result.',
	'fieldConfig': 'Profile height editor role request component tag.',
	'pathAuthorAnchor': 'User entry diff.',
	'messageMethod': 'Widget size line duration title hidden method.',
	'diffIconCollapse': 'Owner pattern baseline.',
	'countDate': 'Party active collapse version branch remark uptake label dashboard.',
	'logAlert': 'Address baseline condition detail spark.',
	'propertyRemark': 'Link file active.',
	'reportModelBuild': 'Review stage width import.',
	'figureRatingAnnotation': 'Filter target message exterior index.',
	'layoutElement': 'Scope percent created caption date target default step error.',
	'addressActionDepth': 'View count setting child format project.',
	'optionExpand': 'Party meter account bundle health scope report compare dependency.',
	'filterTarget': 'Pattern toggle health task meter period.',
	'reportHidden': 'Index width check component duration layout.',
	'testCollapse': 'Author parent connector record setting.',
	'accountIndex': 'Review location type flag server identifier health chart.',
	'issueHeader': 'Baseline element dashboard tag entry total editor.',
	'figureSettingTest': 'Author component caption.',
	'disabledProject': 'Progress canvas disabled state key layout.',
	'dialogCover': 'Exterior percent annotation update percent scope meter icon.',
	'recordUserElement': 'Limit unit channel table total action scope progress item.',
};

/** Loads the data of the measures run-query view. */
export function loader059(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1690(column.title) + c1269(column.title));
}
