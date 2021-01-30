<?php
namespace OCA\Chores\Service;

use OCP\IDbConnection;

use OCA\Chores\Db\ChoreMapper;
use OCA\Chores\Db\WorklogItem;
use OCA\Chores\Db\WorkMapper;
use OCA\Chores\Db\MemberMapper;

class ChoreService {
  private $conn;
  private $choreMapper;

  public function __construct(IDbConnection $db, ChoreMapper $choreMapper) {
    $this->conn = $db;
    $this->choreMapper = $choreMapper;
  }

  public static function nextDueDate($repeat, $completedTime) {
  }
}
