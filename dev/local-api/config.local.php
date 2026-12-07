<?php
// LOCAL TESTING ONLY. Docker mounts this file as mail/config.local.php inside the
// local PHP container. It lives outside public/ so it is never built or uploaded.
return [
  // Write emails to dev/local-api/logs/mail.log instead of sending them.
  'mail_mode' => 'log',
  'mail_log_file' => '/logs/mail.log',
  // The mock Odoo server (mock-odoo.js) on this computer.
  'odoo_webhooks' => [
    'contact' => 'http://host.docker.internal:8070/web/hook/contact',
    'career' => 'http://host.docker.internal:8070/web/hook/career',
    'newsletter' => 'http://host.docker.internal:8070/web/hook/newsletter',
  ],
];
