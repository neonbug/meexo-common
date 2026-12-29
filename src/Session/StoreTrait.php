<?php namespace Neonbug\Common\Session;

/**
 * Creates a CSRF token only when it's needed, instead of at the start of each session.
 */
trait StoreTrait {

	/**
	 * {@inheritdoc}
	 */
	public function start()
	{
		$this->loadSession();

		return $this->started = true;
	}
	
	/**
	 * Get the CSRF token value.
	 *
	 * @return string
	 */
	public function token()
	{
		if ( ! $this->has('_token')) $this->regenerateToken();
		
		return $this->get('_token');
	}

}
