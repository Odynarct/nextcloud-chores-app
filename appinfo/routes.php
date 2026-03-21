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
    ['name' => 'Page#index', 'url' => '/', 'verb' => 'GET'],

    // Team Management
    ['name' => 'API#getTeam', 'url' => '/api/v1.0/team', 'verb' => 'GET'],
    ['name' => 'API#createTeam', 'url' => '/api/v1.0/team', 'verb' => 'POST'],
    ['name' => 'API#inviteUserToTeam', 'url' => '/api/v1.0/team/{teamId}/invites', 'verb' => 'POST'],
    ['name' => 'API#removeUserFromTeam', 'url' => '/api/v1.0/team/{teamId}/members/{userIdToRemove}', 'verb' => 'DELETE'],

    // Account
    ['name' => 'API#getOwnTeam', 'url' => '/api/v1.0/account/team', 'verb' => 'GET'],
    ['name' => 'API#getOwnInvitations', 'url' => '/api/v1.0/account/invites', 'verb' => 'GET'],
    ['name' => 'API#acceptInvitation', 'url' => '/api/v1.0/account/invites/accept', 'verb' => 'POST'],

    ['name' => 'API#getChores', 'url' => '/api/v1.0/team/{teamId}/chores', 'verb' => 'GET'],
    ['name' => 'API#postChores', 'url' => '/api/v1.0/team/{teamId}/chores', 'verb' => 'POST'],
    ['name' => 'API#patchChore', 'url' => '/api/v1.0/team/{teamId}/chores/{choreId}', 'verb' => 'PATCH'],
    ['name' => 'API#deleteChore', 'url' => '/api/v1.0/team/{teamId}/chores/{choreId}', 'verb' => 'DELETE'],

    ['name' => 'API#getWorklog', 'url' => '/api/v1.0/team/{teamId}/work', 'verb' => 'GET'],
    ['name' => 'API#submitWork', 'url' => '/api/v1.0/team/{teamId}/work', 'verb' => 'POST'],
  ]
];
