<?php
namespace OCA\Chores\Db;

use OCP\IDbConnection;
use OCP\AppFramework\Db\QBMapper;

class WorkMapper extends QBMapper {

  public function __construct(IDbConnection $db) {
    parent::__construct($db, 'chores_worklog', WorklogItem::class);
  }

  public function itemExists(string $id) {
    $qb = $this->db->getQueryBuilder();

    $qb->select('id')
       ->from('chores_worklog')
       ->where(
         $qb->expr()->eq('id', $qb->createNamedParameter($id))
       );

    $result = $this->findEntities($qb);
    return (count($result) > 0);
  }

  public function findAll(string $teamId) {
    $qb = $this->db->getQueryBuilder();

    $qb->select('c.*')
       ->from('chores_worklog', 'c')
       ->where(
         $qb->expr()->eq('team_id', $qb->createNamedParameter($teamId))
       );

    return $this->findEntities($qb);
  }

}
