<?php
/**
 * Hostinger Database & Security Configuration
 * 1. Copy this file to `config.php` in the same folder (`public/api/config.php` or on your Hostinger server).
 * 2. Fill in your Hostinger MySQL database credentials from hPanel -> Databases -> Management.
 * 3. `config.php` is gitignored so your credentials are never exposed in Git.
 */

return [
    'db_host' => 'localhost',
    'db_name' => 'u123456789_hqx_cms',
    'db_user' => 'u123456789_hqx_user',
    'db_pass' => 'YOUR_HOSTINGER_DB_PASSWORD',
    'db_charset' => 'utf8mb4',
    // Token lifetime in seconds (default: 7 days)
    'token_ttl' => 604800,
    // Allowed CORS origin (leave '*' or set your domain e.g. 'https://hqxglobal.com')
    'cors_origin' => '*',
];
