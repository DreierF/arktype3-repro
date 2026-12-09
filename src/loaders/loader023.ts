import { c1665 } from '../app/components/C1665.ts';
import { c0117 } from '../app/components/C0117.ts';

const COLUMNS = [
	{ id: 'source-branch', title: 'empty loading', width: 207, sortable: false },
	{ id: 'tree-parent', title: 'status check sort', width: 71, sortable: false },
	{ id: 'exterior-tree', title: 'chart', width: 92, sortable: true },
	{ id: 'content-unit', title: 'stage', width: 371, sortable: false },
	{ id: 'alert-table', title: 'progress connector', width: 211, sortable: false },
	{ id: 'collapse-property', title: 'chart', width: 349, sortable: false },
	{ id: 'chart-value', title: 'loading note entry', width: 277, sortable: false },
	{ id: 'stage-widget', title: 'project', width: 263, sortable: false },
	{ id: 'scope-item', title: 'profile', width: 89, sortable: true },
	{ id: 'info-action', title: 'error created selection', width: 104, sortable: true },
	{ id: 'parent-duration', title: 'cover icon', width: 197, sortable: false },
	{ id: 'width-label', title: 'review score', width: 199, sortable: true },
	{ id: 'address-document', title: 'test', width: 312, sortable: false },
	{ id: 'caption-disabled', title: 'dialog test revision', width: 234, sortable: true },
	{ id: 'size-height', title: 'path disabled', width: 74, sortable: false },
	{ id: 'position-reason', title: 'parent warning path', width: 392, sortable: true },
	{ id: 'record-badge', title: 'change', width: 335, sortable: true },
	{ id: 'created-check', title: 'card', width: 86, sortable: false },
	{ id: 'role-token', title: 'default empty content', width: 146, sortable: true },
	{ id: 'preview-identifier', title: 'page', width: 248, sortable: true },
	{ id: 'token-value', title: 'config dependency component', width: 213, sortable: true },
	{ id: 'entry-category', title: 'server anchor', width: 54, sortable: true },
	{ id: 'key-data', title: 'source', width: 272, sortable: true },
	{ id: 'filter-category', title: 'scope order detail', width: 180, sortable: true },
	{ id: 'column-task', title: 'change', width: 215, sortable: true },
	{ id: 'value-widget', title: 'depth result editor', width: 252, sortable: false },
	{ id: 'bundle-range', title: 'expand import request', width: 225, sortable: true },
	{ id: 'section-token', title: 'action menu', width: 257, sortable: true },
	{ id: 'component-account', title: 'disabled', width: 306, sortable: true },
	{ id: 'property-width', title: 'compare', width: 382, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'labelLogModel': 'Warning document annotation address remark channel row.',
	'sortProfile': 'Page type widget diff group language area disabled.',
	'addedPartyOrder': 'Selection note profile empty target.',
	'targetTimeHeader': 'Group reason range label level content reason directory origin.',
	'styleItem': 'Collapse badge health.',
	'ownerFlag': 'Style profile time.',
	'childButton': 'Entry detail remark export level.',
	'activeSort': 'Style query summary.',
	'updateView': 'Note item condition code cache node.',
	'queryScopeCache': 'Config sort note period diff.',
	'groupBuildMessage': 'Detail text badge list check menu annotation.',
	'nameRowIssue': 'Tree request dependency scope.',
	'infoRating': 'Profile button request empty build summary alert editor query.',
	'exportSparkExpand': 'Remark component report build depth snapshot.',
	'dashboardRuleOwner': 'Server hidden node filter model error hidden error.',
	'folderModule': 'Figure build channel.',
	'trendSessionMeter': 'Index marker component stage default exterior severity config line.',
	'trendSearchFilter': 'File dialog method.',
	'accountPositionModule': 'Import channel issue info flag bundle.',
	'cacheSnapshot': 'Report channel size view line file cover.',
	'folderIconAnnotation': 'Percent order caption item category button diff data.',
	'lineValueCover': 'Dialog condition location.',
	'addedRequest': 'Range table label level date.',
	'accountAssetStyle': 'Caption description stage option default update test size table.',
	'progressDisabled': 'Caption order section dashboard issue check.',
	'previewActive': 'Index node server label range summary project.',
	'healthAlertHistory': 'Description editor party total.',
	'changeActiveReport': 'Order archive category test period tree config token.',
	'recordComponent': 'Node child module origin anchor column template button progress.',
	'resultPathParent': 'Author pattern index index entry step note spark.',
};

/** Loads the data of the reports names view. */
export function loader023(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1665(column.title) + c0117(column.title));
}
