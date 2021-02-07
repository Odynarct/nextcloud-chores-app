<?php

  namespace OCA\Chores\Migration;

  use Closure;
  use OCP\DB\ISchemaWrapper;
  use OCP\Migration\SimpleMigrationStep;
  use OCP\Migration\IOutput;

  class Version000001Date20210207170000 extends SimpleMigrationStep {

    /**
    * @param IOutput $output
    * @param Closure $schemaClosure The `\Closure` returns a `ISchemaWrapper`
    * @param array $options
    * @return null|ISchemaWrapper
    */
    public function changeSchema(IOutput $output, Closure $schemaClosure, array $options) {
        /** @var ISchemaWrapper $schema */
        $schema = $schemaClosure();

        $invites = $schema->createTable('chores_invites');
        $invites->addColumn('id', 'string', [
          'notnull' => true,
        ]);
        $invites->addColumn('team_id', 'integer', [
          'notnull' => true,
        ]);
        $invites->addColumn('user_id', 'string', [
          'notnull' => true,
          'length' => 200,
        ]);
        $invites->setPrimaryKey(['id']);

        $invites->addForeignKeyConstraint($schema->getTable('chores_teams'), ['team_id'], ['id'], ['onUpdate' => 'CASCADE']);
        $invites->addIndex(['team_id'], 'chores_invites_team_idx');
        $invites->addIndex(['user_id'], 'chores_invites_user_idx');

        return $schema;
    }
}
