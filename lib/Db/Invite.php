<?php
namespace OCA\Chores\Db;

use JsonSerializable;

use OCP\AppFramework\Db\Entity;

class Invite extends Entity implements JsonSerializable {

  protected $teamId;
  protected $userId;

  public function __construct() {
    $this->addType('id', 'string');
    $this->addType('teamId', 'integer');
    $this->addType('userId', 'string');
  }

  public function jsonSerialize() {
    return [
      'inviteId' => $this->id,
      'teamId' => $this->teamId,
      'userId' => $this->userId,
    ];
  }
}

