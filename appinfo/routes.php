<?php
/**
 * Create your routes in here. The name is the lowercase name of the controller
 * without the controller part, the stuff after the hash is the method.
 * e.g. page#index -> OCA\Chores\Controller\PageController->index()
 *
 * The controller class has to be registered in the application.php file since
 * it's instantiated in there
 */
return [
    'routes' => [
	   ['name' => 'page#index', 'url' => '/', 'verb' => 'GET'],
	   ['name' => 'page#do_echo', 'url' => '/echo', 'verb' => 'POST'],

	   ['name' => 'page#get_team', 'url' => '/api/v1.0/team', 'verb' => 'GET'],
	   ['name' => 'page#get_chores', 'url' => '/api/v1.0/team/{teamId}/chores', 'verb' => 'GET'],
	   ['name' => 'page#post_chores', 'url' => '/api/v1.0/team/{teamId}/chores', 'verb' => 'POST'],
	   ['name' => 'page#submit_work', 'url' => '/api/v1.0/team/{teamId}/chores/work', 'verb' => 'POST'],
    ]
];
