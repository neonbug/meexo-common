import global from './global';
import { createListTable } from './list_table';

let app_data = {};
let table = null; // null if a list draws its items by itself, e.g. menu

function initDelete()
{
	if (app_data.config.delete_route == null) return;

	$(document).on('click', '.delete-item', function(e) {
		e.preventDefault();

		const id_item = this.dataset.idItem;
		const modal = $('.delete-item-modal');
		const button = $('.ui.ok', modal);

		modal.modal({
			blurring: true,
			onApprove: function() {
				if (button.hasClass('loading')) return false;
				button.addClass('loading');

				$.post(app_data.config.delete_route, { id: id_item }, null, 'json').then(function(data) {
					return data && data.success ? data : $.Deferred().reject();
				}).done(function() {
					global.showToast('success', app_data.trans.messages.deleted);
					if (table !== null) table.removeRow(id_item);
					else setTimeout(function() { document.location.reload(); }, 3000);
				}).fail(function() {
					if (app_data.trans.messages.delete_failed) global.showToast('error', app_data.trans.messages.delete_failed);
				}).always(function() {
					modal.modal('hide');
					button.removeClass('loading');
				});

				return false;
			}
		}).modal('show');
	});
}

export function init(trans, config)
{
	app_data = { trans: trans, config: config };

	$(document).ready(function() {
		if (config.table) {
			table = createListTable($('.items-list'), trans.table, Object.assign({
				edit_route:       config.edit_route,
				delete_route:     config.delete_route,
				save_order_route: config.save_order_route
			}, config.table));
		}
		initDelete();
	});
}
