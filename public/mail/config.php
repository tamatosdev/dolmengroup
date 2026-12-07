<?php
$defaults = [
  'to_email' => 'info@dolmengroup.com',
  'to_name' => 'Dolmen Group',
  'from_email' => 'info@dolmengroup.com',
  'from_name' => 'Dolmen Website',
  'smtp_host' => 'mail.dolmengroup.com',
  'smtp_port' => 587,
  'smtp_secure' => 'tls',
  'smtp_user' => 'info@dolmengroup.com',
  'smtp_pass' => '',
  // Odoo webhook URL per form (Automation Rule → "On webhook"). Empty = not sent to Odoo.
  // Put the real URLs in config.local.php on the server: they contain a secret token.
  'odoo_webhooks' => [
    'contact' => '',
    'career' => '',
    'newsletter' => '',
  ],
  'odoo_timeout' => 20,
];

$localFile = __DIR__ . '/config.local.php';
if (is_file($localFile)) {
  $local = require $localFile;
  if (is_array($local)) {
    return array_merge($defaults, $local);
  }
}

return $defaults;
