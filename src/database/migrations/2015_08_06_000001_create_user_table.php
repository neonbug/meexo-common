<?php

use Illuminate\Support\Str;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateUserTable extends Migration {

	/**
	 * Run the migrations.
	 *
	 * @return void
	 */
	public function up()
	{
		Schema::create('user', function(Blueprint $table)
		{
			$table->increments('id_user');
			$table->string('name');
			$table->string('username')->unique();
			$table->string('password', 60);
			$table->rememberToken();
			$table->timestamps();
		});
		
		$password = Str::random(16);

		DB::table('user')->insert(
			['name' => 'Administrator', 'username' => 'admin', 'password' => bcrypt($password), 
				'created_at' => date('Y-m-d'), 'updated_at' => date('Y-m-d')]
		);

		if (!DB::connection()->pretending()) $this->showPassword($password);
	}

	/**
	 * Password isn't saved anywhere, so show it at the end, where it's not lost among other migrations.
	 */
	private function showPassword($password)
	{
		if (!app()->runningInConsole()) return;

		app()->terminating(function() use ($password) {
			(new \Symfony\Component\Console\Output\ConsoleOutput())->writeln([
				'',
				'  Log into the admin area with this username and password. The password will not be shown again.',
				'',
				'  Username: admin',
				'  Password: ' . $password,
				''
			]);
		});
	}

	/**
	 * Reverse the migrations.
	 *
	 * @return void
	 */
	public function down()
	{
		Schema::drop('user');
	}

}
