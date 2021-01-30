<?php
namespace OCA\Chores\Db;

use OCP\IDBConnection;
use OCP\AppFramework\Db\QBMapper;

class ChoreMapper extends QBMapper {

  public function __construct(IDBConnection $db) {
    parent::__construct($db, 'chores_chores', Chore::class);
  }

  public function findById(int $teamId, int $choreId): Chore {
    $qb = $this->db->getQueryBuilder();

    $qb->select('c.*')
       ->from($this->tableName, 'c')
       ->where(
         $qb->expr()->eq('team_id', $qb->createNamedParameter($teamId))
       )
       ->andWhere(
         $qb->expr()->eq('id', $qb->createNamedParameter($choreId))
       )
       ;

    return $this->findEntity($qb);
  }

  public function findAll(string $teamId) {
    $qb = $this->db->getQueryBuilder();

    $qb->select('c.*')
       ->from($this->tableName, 'c')
       ->where(
         $qb->expr()->eq('team_id', $qb->createNamedParameter($teamId))
       )
       ->orderBy('due', 'ASC')
       ;

    return $this->findEntities($qb);
  }

  public function updateDueDate(int $choreId, \DateTimeImmutable $dueDate) {
    $due = $dueDate->format('c');
    $qb = $this->db->getQueryBuilder();
    $qb->update($this->tableName)
       ->where(
         $qb->expr()->eq('id', $qb->createNamedParameter($choreId))
       )
       ->set('due', $qb->func()->greatest('due',
         $qb->createNamedParameter($due)
       ))
       ->execute();
  }

}
