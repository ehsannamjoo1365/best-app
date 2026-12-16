<?php
// Example only. Keep real configuration outside the public web root and out of Git.
return [
  'live_enabled' => false,
  'methods' => ['BTC'=>false,'BCH'=>false,'XRP'=>false,'ADA'=>false,'BANK_USD'=>false,'BANK_EUR'=>false],
  'config_path_env' => 'WALLET_CONFIG_PATH',
];
