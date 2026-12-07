<?php
/**
 * Copy this file to config.local.php on the server and fill SMTP password.
 * config.local.php is gitignored.
 */
return [
  'to_email' => 'info@dolmengroup.com',
  'to_name' => 'Dolmen Group',
  'from_email' => 'info@dolmengroup.com',
  'from_name' => 'Dolmen Website',
  'smtp_host' => 'mail.dolmengroup.com',
  'smtp_port' => 587,
  'smtp_secure' => 'tls', // ssl (port 465) | tls (port 587, STARTTLS)
  'smtp_user' => 'info@dolmengroup.com',
  'smtp_pass' => 'YOUR_EMAIL_PASSWORD_HERE',
  // Odoo webhook URLs from the client (one per form). Leave a form '' to skip it.
  'odoo_webhooks' => [
    'contact' => 'https://YOUR-ODOO.odoo.com/web/hook/CONTACT-TOKEN',
    'career' => 'https://YOUR-ODOO.odoo.com/web/hook/CAREER-TOKEN',
    'newsletter' => 'https://YOUR-ODOO.odoo.com/web/hook/NEWSLETTER-TOKEN',
  ],
];
