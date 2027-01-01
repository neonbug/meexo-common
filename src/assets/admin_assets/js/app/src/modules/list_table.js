import {
	columnFilteringFeature, constructTable, createFilteredRowModel, createPaginatedRowModel, createSortedRowModel,
	rowPaginationFeature, rowSortingFeature, tableFeatures
} from '@tanstack/table-core';
import { storeReactivityBindings } from '@tanstack/table-core/store-reactivity-bindings';
import global from './global';

// TanStack Table takes care of sorting, filtering and paging; everything visible is drawn here

function escapeHtml(value)
{
	return String(value).replace(/[&<>"']/g, function(c) {
		return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
	});
}

// ignores case and accents, so that "srecanje" also finds "Srečanje"
export function normalize(value)
{
	return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').trim();
}

export function formatDate(value, pattern)
{
	const match = /^(\d+)-(\d+)-(\d+)/.exec(value);
	if (!match) return '';
	
	const tokens = { YYYY: match[1], MM: match[2], DD: match[3], M: Number(match[2]), D: Number(match[3]) };
	return pattern.replace(/YYYY|MM|DD|M|D/g, function(token) { return tokens[token]; });
}

const template = document.createElement('template');
function htmlToText(html)
{
	template.innerHTML = html;
	return template.content.textContent.trim();
}

// links contain an address for each locale, which is empty if the item isn't accessible in that language;
// sites with their own list view use content-link.blade.php instead, so it has to be changed as well
function drawContentLinks(links, trans)
{
	const locales = Object.keys(links);
	if (locales.length > 1) {
		return '<span class="content-links">' + locales.map(function(locale) {
			return (links[locale] == '' ? '<span>' + escapeHtml(locale) + '</span>' :
				'<a href="' + escapeHtml(links[locale]) + '">' + escapeHtml(locale) + '</a>');
		}).join(' ') + '</span>';
	}

	const url = links[locales[0]] || '';
	return (url == '' ? '<span>/</span>' :
		'<a href="' + escapeHtml(url) + '">' + escapeHtml(trans.content_link) + '</a>');
}

/*
Each row is transformed into:
{
	id, 
	values, // for sorting
	texts,  // normalized, for filtering; null if a column can't be filtered by text
	html    // null for columns drawn by drawCell
}
*/
function prepareRow(row, config, trans)
{
	const item = { id: row[0], values: [], texts: [], html: [] };
	
	config.columns.forEach(function(column, i) {
		let html   = (column.html ? row[i + 1][1] : null);
		let value  = (column.html ? row[i + 1][0] : row[i + 1]);
		let text   = null;
		
		if (html !== null) text = htmlToText(html);
		else if (column.type == 'text') text = value;
		
		if (column.type == 'content-link') {
			if (html === null) html = drawContentLinks(value, trans);
			value = Object.values(value).join(' ');
		}
		if (value === null) value = text;
		if (column.type == 'boolean') value = (value ? 1 : 0);
		
		item.values.push(value);
		item.texts.push(text === null || column.type == 'boolean' ? null : normalize(text));
		item.html.push(html);
	});
	
	return item;
}

function getFilterType(column, i, rows)
{
	if ([ 'text', 'boolean' ].includes(column.type)) return column.type;
	if ([ 'date', 'image', 'content-link' ].includes(column.type)) return null;
	return (rows.some(function(row) { return row.texts[i] != ''; }) ? 'text' : null);
}

function drawCell(row, column, i, config)
{
	if (row.html[i] !== null) return row.html[i];
	
	const value = row.values[i];
	switch (column.type)
	{
		case 'boolean':
			return '<i class="large ' + (value ? 'green checkmark' : 'red close') + ' icon"></i>';
		case 'date':
			return escapeHtml(formatDate(value, config.date_pattern));
		case 'image':
			return (value == '' ? '' : '<img src="' + escapeHtml(value) + '" loading="lazy" />');
	}
	return escapeHtml(value);
}

function filterRow(filter_types)
{
	return function(row, column_id, value) {
		const i = Number(column_id);
		if (filter_types[i] == 'boolean') return row.original.values[i] == value;
		return row.original.texts[i].includes(normalize(value));
	};
}

//== state is kept in the address, so that reload, back button and shared links work ==

const QUERY_KEYS = [ 'sort', 'page', 'size' ];
const FILTER_PREFIX = 'filter-';

function readState(config, filter_types)
{
	const query = new URLSearchParams(window.location.search);
	const findColumn = function(name) {
		return config.columns.findIndex(function(column) { return column.name === name; });
	};
	
	const state = {
		sorting: [], 
		columnFilters: [], 
		pagination: { pageIndex: 0, pageSize: config.page_size }
	};
	
	let sort = config.default_sort;
	if (query.get('sort')) {
		const name = query.get('sort').replace(/^-/, '');
		if (findColumn(name) != -1) sort = { name: name, desc: query.get('sort')[0] == '-' };
	}
	if (sort) state.sorting.push({ id: String(findColumn(sort.name)), desc: sort.desc });
	
	query.forEach(function(value, key) {
		if (!key.startsWith(FILTER_PREFIX) || value == '') return;
		const i = findColumn(key.substring(FILTER_PREFIX.length));
		if (i == -1 || filter_types[i] === null) return;
		if (filter_types[i] != 'boolean' || [ '0', '1' ].includes(value)) state.columnFilters.push({ id: String(i), value: value });
	});
	
	const size = query.get('size');
	if (size == 'all' && config.manual_order) state.pagination.pageSize = 0;
	else if (config.page_sizes.includes(Number(size))) state.pagination.pageSize = Number(size);
	
	const page = parseInt(query.get('page'), 10);
	if (page > 0) state.pagination.pageIndex = page - 1;
	
	return state;
}

function writeState(state, config, page_size)
{
	const url = new URL(window.location.href);
	Array.from(url.searchParams.keys()).forEach(function(key) {
		if (QUERY_KEYS.includes(key) || key.startsWith(FILTER_PREFIX)) url.searchParams.delete(key);
	});
	
	state.columnFilters.forEach(function(filter) {
		url.searchParams.set(FILTER_PREFIX + config.columns[Number(filter.id)].name, filter.value);
	});
	
	const sort = state.sorting[0];
	if (sort) {
		const name = config.columns[Number(sort.id)].name;
		const is_default = (config.default_sort && config.default_sort.name == name && config.default_sort.desc == sort.desc);
		if (!is_default) url.searchParams.set('sort', (sort.desc ? '-' : '') + name);
	}
	
	if (page_size != config.page_size) url.searchParams.set('size', page_size == 0 ? 'all' : page_size);
	if (state.pagination.pageIndex > 0) url.searchParams.set('page', state.pagination.pageIndex + 1);
	
	if (url.href != window.location.href) window.history.replaceState(window.history.state, '', url.href);
}

//== table ==

/*
config contains data prepared by AdminListTable and these routes (null if not available):
- edit_route, containing ITEM_ID
- delete_route
- save_order_route
*/
export function createListTable($container, trans, config)
{
	const $table  = $('.items-table', $container);
	const $tbody  = $('tbody', $table);
	const columns = config.columns;

	// label for items whose newest version is a draft, next to the first text that isn't an ID
	const version_states = config.version_states || {};
	const label_index = columns.findIndex(function(column) { return column.type == 'text' && !column.is_id; });
	const drawVersionLabel = function(row, i) {
		const state = version_states[row.id];
		if (!state || i != Math.max(label_index, 0)) return '';
		return ' <span class="ui small label">' + escapeHtml(state == 'draft' ? trans.version_draft : trans.version_newer) + '</span>';
	};
	
	let rows = config.rows.map(function(row) { return prepareRow(row, config, trans); });
	const filter_types = columns.map(function(column, i) { return getFilterType(column, i, rows); });
	
	const collator = new Intl.Collator(config.locale, { numeric: true });
	const state = readState(config, filter_types);
	let page_size = state.pagination.pageSize; // 0 = all

	// items without sorting are in manual order, so sorting by this column in ascending order isn't needed
	const ord_index  = (config.manual_order ? columns.findIndex(function(column) { return column.name === config.ord_fields[0]; }) : -1);
	const ord_column = (ord_index == -1 ? null : String(ord_index));
	const withoutOrd = function(sorting) {
		return sorting.filter(function(sort) { return sort.id !== ord_column || sort.desc; });
	};
	state.sorting = withoutOrd(state.sorting);
	
	const getPageSize = function() { return page_size == 0 ? Math.max(rows.length, 1) : page_size; };
	state.pagination.pageSize = getPageSize();
	
	const table = constructTable({
		features: tableFeatures({
			coreReactivityFeature: storeReactivityBindings(), 
			columnFilteringFeature, 
			rowSortingFeature, 
			rowPaginationFeature, 
			filteredRowModel:  createFilteredRowModel(), 
			sortedRowModel:    createSortedRowModel(), 
			paginatedRowModel: createPaginatedRowModel()
		}), 
		data: rows, 
		columns: columns.map(function(column, i) {
			return {
				id: String(i), 
				accessorFn: function(row) { return row.values[i]; }, 
				filterFn: filterRow(filter_types), 
				sortFn: function(a, b) {
					const x = a.original.values[i], y = b.original.values[i];
					return (typeof x == 'number' && typeof y == 'number' ? x - y : collator.compare(x, y));
				}
			};
		}), 
		getRowId: function(row) { return String(row.id); }, 
		autoResetPageIndex: false, 
		initialState: state
	});
	
	const getState     = function() { return table.store.state; };
	const getSort      = function() { return getState().sorting[0] || null; };
	const getShownSort = function() { return getSort() || (ord_column === null ? null : { id: ord_column, desc: false }); };
	const hasFilters   = function() { return getState().columnFilters.length > 0; };
	const canReorder   = function() {
		return config.save_order_route !== null && getSort() === null && !hasFilters() && table.getPageCount() <= 1;
	};
	
	//== drawing ==
	
	function drawHead()
	{
		const sort = getShownSort();
		$('th[data-column]', $table).each(function() {
			const direction = (sort && sort.id == this.dataset.column ? (sort.desc ? 'descending' : 'ascending') : 'none');
			this.setAttribute('aria-sort', direction);
			$('.list-sort > .icon', this).attr('class', 
				(direction == 'none' ? 'sort' : (direction == 'ascending' ? 'caret up' : 'caret down')) + ' icon');
		});
	}
	
	function drawRows()
	{
		const can_reorder = canReorder();
		const html = table.getRowModel().rows.map(function(table_row) {
			const row = table_row.original;
			const id  = escapeHtml(row.id);
			let tr = '<tr data-id-item="' + id + '">';
			
			if (config.edit_route !== null) {
				tr += '<td class="collapsing"><a href="' + 
					escapeHtml(config.edit_route.replace('ITEM_ID', encodeURIComponent(row.id))) + 
					'" class="ui label blue only-icon"><i class="write icon"></i></a></td>';
			}
			if (config.delete_route !== null) {
				tr += '<td class="collapsing"><a href="#" class="ui label red only-icon delete-item" data-id-item="' + id + 
					'"><i class="trash icon"></i></a></td>';
			}
			columns.forEach(function(column, i) {
				tr += '<td class="' + (column.important ? '' : 'desktop-only') + (column.type == 'date' ? ' list-date' : '') + '">' + 
					drawCell(row, column, i, config) + drawVersionLabel(row, i) + '</td>';
			});
			if (config.save_order_route !== null) {
				// title is on the cell, because disabled buttons don't react to mouse
				tr += '<td' + (can_reorder ? '' : ' class="list-order-disabled" title="' + escapeHtml(trans.order_disabled) + '"') + '>' + 
					'<button class="ui icon button items-order-handle" type="button"' + (can_reorder ? '' : ' disabled') + 
					'>&#x21C5;</button></td>';
			}
			
			return tr + '</tr>';
		});
		
		if (html.length == 0) {
			html.push('<tr class="list-empty"><td colspan="' + $('thead > tr:first-child > th', $table).length + '">' + 
				escapeHtml(trans.no_items) + '</td></tr>');
		}
		$tbody.html(html.join(''));
		
		if (config.save_order_route !== null) initReorder(can_reorder);
	}
	
	function drawFooter()
	{
		const total      = table.getFilteredRowModel().rows.length;
		const page_index = getState().pagination.pageIndex;
		const page_count = table.getPageCount();
		const size       = getPageSize();
		
		$('.list-range', $container).text(total == 0 ? '' : trans.range
			.replace(':from', page_index * size + 1)
			.replace(':to', Math.min((page_index + 1) * size, total))
			.replace(':total', total));
		
		// first, last and pages around the current one
		const pages = [];
		for (let i = 0; i < page_count; i++) {
			if (i == 0 || i == page_count - 1 || Math.abs(i - page_index) <= 1) pages.push(i);
			else if (pages[pages.length - 1] !== null) pages.push(null);
		}
		
		const button = function(i, label, title, disabled) {
			return '<button type="button" data-page="' + i + '" aria-label="' + escapeHtml(title) + '"' +
				(disabled ? ' disabled' : '') + '>' + label + '</button>';
		};

		// current page is a dropdown with all pages
		const select = function() {
			let options = '';
			for (let i = 0; i < page_count; i++) {
				options += '<option value="' + i + '"' + (i == page_index ? ' selected' : '') + '>' + (i + 1) + '</option>';
			}
			return '<select aria-label="' + escapeHtml(trans.page) + '">' + options + '</select>';
		};

		$('.list-pages', $container).toggle(page_count > 1).html(
			button(page_index - 1, '<i class="chevron left icon"></i>', trans.previous, page_index == 0) + 
			pages.map(function(i) {
				if (i === null) return '<span>…</span>';
				return (i == page_index ? select() : button(i, i + 1, trans.page + ' ' + (i + 1), false));
			}).join('') + 
			button(page_index + 1, '<i class="chevron right icon"></i>', trans.next, page_index >= page_count - 1)
		);
	}
	
	function draw()
	{
		// the page might not exist anymore, e.g. after deleting its last item
		const last_page = Math.max(table.getPageCount() - 1, 0);
		if (getState().pagination.pageIndex > last_page) table.setPageIndex(last_page);
		
		drawHead();
		drawRows();
		drawFooter();
		writeState(getState(), config, page_size);
		
		$table.trigger('list:draw'); // for custom field types
	}
	
	//== inputs ==
	
	// checkboxes have three states: all (indeterminate, value is empty), yes (1) and no (0)
	function setCheckbox(checkbox, value)
	{
		checkbox.dataset.value = value;
		checkbox.checked       = (value == '1');
		checkbox.indeterminate = (value == '');
		checkbox.title = { '': trans.all, 1: trans.yes, 0: trans.no }[value];
	}
	
	function setInputs()
	{
		const filters = {};
		getState().columnFilters.forEach(function(filter) { filters[filter.id] = filter.value; });
		
		$('.list-filters [data-column]', $table).each(function() {
			const value = (this.dataset.column in filters ? filters[this.dataset.column] : '');
			if (this.type == 'checkbox') setCheckbox(this, value);
			else this.value = value;
		});
		$('.list-page-size select', $container).val(page_size);
	}
	
	function changeFilter(change)
	{
		change();
		table.setPageIndex(0);
		draw();
	}
	
	function initInputs()
	{
		$table.on('input', '.list-filters [data-column]', function() {
			const column = this.dataset.column;
			let value = this.value;
			if (this.type == 'checkbox') {
				value = { '': '1', 1: '0', 0: '' }[this.dataset.value];
				setCheckbox(this, value);
			}
			
			changeFilter(function() {
				const filters = getState().columnFilters.filter(function(filter) { return filter.id != column; });
				table.setColumnFilters(value == '' ? filters : filters.concat([ { id: column, value: value } ]));
			});
		});
		
		$table.on('click', '.list-filter > button', function() {
			$(this).prev('input').val('').trigger('input').focus();
		});

		$table.on('click', '.list-sort', function() {
			const id   = $(this).closest('th').data('column').toString();
			const sort = getShownSort();

			let sorting = [ { id: id, desc: false } ];
			if (sort && sort.id == id) {
				// third click returns to manual order
				sorting = (sort.desc && config.manual_order ? [] : [ { id: id, desc: !sort.desc } ]);
			}
			changeFilter(function() { table.setSorting(withoutOrd(sorting)); });
		});
		
		const goToPage = function(page_index) {
			table.setPageIndex(page_index);
			draw();

			const top = $container[0].getBoundingClientRect().top;
			if (top < 0) window.scrollTo(0, window.pageYOffset + top);
		};
		$container.on('click', '.list-pages [data-page]', function() { goToPage(Number(this.dataset.page)); });
		$container.on('change', '.list-pages > select', function() {
			goToPage(Number(this.value));
			$('.list-pages > select', $container)[0].focus({ preventScroll: true }); // it was drawn again
		});
		
		$container.on('change', '.list-page-size select', function() {
			page_size = Number(this.value);
			table.setPagination({ pageIndex: 0, pageSize: getPageSize() });
			draw();
		});
	}
	
	//== manual order ==
	
	function initReorder(can_reorder)
	{
		if ($tbody.data('opts')) $tbody.sortable('destroy');
		if (!can_reorder) return;
		
		$tbody.sortable({
			handle: '.items-order-handle', 
			forcePlaceholderSize: true, 
			placeholder: '<tr class="list-placeholder"><td colspan="' + 
				$('thead > tr:first-child > th', $table).length + '"></td></tr>', 
			items: 'tr'
		});
	}
	
	function saveOrder()
	{
		const old_rows = rows;
		const ids = $tbody.children('tr[data-id-item]').toArray().map(function(tr) { return tr.dataset.idItem; });
		const rows_by_id = {};
		rows.forEach(function(row) { rows_by_id[row.id] = row; });
		
		setRows(ids.map(function(id, idx) {
			const values = rows_by_id[id].values.slice(), texts = rows_by_id[id].texts.slice();
			columns.forEach(function(column, i) { // the same numbers as saved by the server
				if (!config.ord_fields.includes(column.name) || column.html) return;
				values[i] = (idx + 1) * 10;
				texts[i]  = String(values[i]);
			});
			return Object.assign({}, rows_by_id[id], { values: values, texts: texts });
		}));
		
		$.post(config.save_order_route, { ids: ids.join(',') }, null, 'json').then(function(data) {
			return data && data.success ? data : $.Deferred().reject();
		}).fail(function() {
			setRows(old_rows);
			global.showToast('error', trans.order_failed);
		});
	}
	
	function setRows(new_rows)
	{
		rows = new_rows;
		table.setOptions(function(options) { return Object.assign({}, options, { data: rows }); });
		if (page_size == 0) table.setPagination(function(old) { return { pageIndex: old.pageIndex, pageSize: getPageSize() }; });
		draw();
	}
	
	initInputs();
	setInputs();
	$tbody.on('sortupdate', saveOrder);
	draw();
	
	return {
		filter_types: filter_types, 
		removeRow: function(id) {
			setRows(rows.filter(function(row) { return String(row.id) != String(id); }));
		}
	};
}
