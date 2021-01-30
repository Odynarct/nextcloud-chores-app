<?php
namespace OCA\Chores\Db;

use JsonSerializable;

use OCP\AppFramework\Db\Entity;

class WorklogItem extends Entity implements JsonSerializable {

  protected $teamId;
  protected $doneTimestamp;
  protected $submitTimestamp;
  protected $memberUid;
  protected $name;
  protected $points;

  public function __construct() {
    $this->addType('id', 'guid');
    $this->addType('teamId', 'integer');
    $this->addType('doneTimestamp', 'datetimetz_immutable');
    $this->addType('submitTimestamp', 'datetimetz_immutable');
    $this->addType('memberUid', 'string');
    $this->addType('name', 'string');
    $this->addType('points', 'string');
  }

  public function jsonSerialize() {
    return [
      'id' => $this->id,
      'member' => $this->memberUid,
      'done' => $this->doneTimestamp,
      'submitted' => $this->submitTimestamp,
      'points' => $this->points,
    ];
  }
}
