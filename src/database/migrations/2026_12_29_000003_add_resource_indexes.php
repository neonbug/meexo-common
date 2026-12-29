<?php

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class AddResourceIndexes extends Migration {

	/**
	 * Run the migrations.
	 *
	 * @return void
	 */
	public function up()
	{
		// value isn't included, because long texts are too large for an index
		Schema::table('resource', function(Blueprint $table)
		{
			$table->index([ 'table_name', 'id_row', 'id_language', 'column_name' ]); // values of items
			$table->index([ 'column_name', 'id_language', 'table_name' ]); // slugs
		});
	}

	/**
	 * Reverse the migrations.
	 *
	 * @return void
	 */
	public function down()
	{
		Schema::table('resource', function(Blueprint $table)
		{
			$table->dropIndex([ 'table_name', 'id_row', 'id_language', 'column_name' ]);
			$table->dropIndex([ 'column_name', 'id_language', 'table_name' ]);
		});
	}

}
