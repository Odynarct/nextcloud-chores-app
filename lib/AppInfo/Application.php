<?php

namespace OCA\Chores\AppInfo;

use OCA\Chores\Capabilities;

use OCP\AppFramework\App;
use OCP\AppFramework\Bootstrap\IBootContext;
use OCP\AppFramework\Bootstrap\IBootstrap;
use OCP\AppFramework\Bootstrap\IRegistrationContext;

class Application extends App implements IBootstrap {
  public const APP_ID = 'chores';

  public function __construct() {
    parent::__construct(self::APP_ID);
  }

  public function register(IRegistrationContext $context): void {
    include_once __DIR__ . '/../../vendor/autoload.php';

    $context->registerCapability(Capabilities::class);
  }

  public function boot(IBootContext $context): void {
  }
}
