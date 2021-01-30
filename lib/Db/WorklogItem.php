<?php
namespace OCA\Chores\Db;

use JsonSerializable;

use OCP\AppFramework\Db\Entity;

class WorklogItem extends Entity implements JsonSerializable {

  protected $teamId;
  protected $timestamp;
  protected $memberUid;
  protected $name;
  protected $points;

  public function __construct() {
    $this->addType('id', 'guid');
    $this->addType('teamId', 'integer');
    $this->addType('timestamp', 'datetimetz_immutable');
    $this->addType('memberUid', 'string');
    $this->addType('name', 'string');
    $this->addType('points', 'string');
  }

  public function jsonSerialize() {
    return [
      'id' => $this->id,
      'member' => $this->memberUid,
      'timestamp' => $this->timestamp,
      'points' => $this->points,
    ];
  }
}
