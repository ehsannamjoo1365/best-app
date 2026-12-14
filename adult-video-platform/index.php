<?php
declare(strict_types=1);
session_start();

if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'age_confirm') {
    if (!hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        exit('Invalid request.');
    }
    $_SESSION['age_attested'] = true;
    header('Location: ' . strtok($_SERVER['REQUEST_URI'], '?'));
    exit;
}

$stories = [
    ['id'=>'the-reunion','title'=>'The Reunion','category'=>'Romance','duration'=>'04:00','tier'=>'Free','description'=>'Two former colleagues meet again and discover that trust takes more than one conversation.','art'=>'reunion'],
    ['id'=>'after-the-rain','title'=>'After the Rain','category'=>'Drama','duration'=>'04:00','tier'=>'VIP','description'=>'An honest conversation changes the direction of a relationship built on second chances.','art'=>'rain'],
    ['id'=>'the-choice','title'=>'The Choice','category'=>'Series','duration'=>'04:00','tier'=>'VIP','description'=>'A difficult decision tests two adults who want to build something lasting.','art'=>'choice'],
    ['id'=>'city-lights','title'=>'City Lights','category'=>'Romance','duration'=>'05:20','tier'=>'Free','description'=>'A chance meeting in a late-night city café leads to an unexpected friendship.','art'=>'city'],
];
$q = trim((string)($_GET['q'] ?? ''));
$category = trim((string)($_GET['category'] ?? ''));
$filtered = array_values(array_filter($stories, static function(array $s) use ($q, $category): bool {
    $matchesQuery = $q === '' || stripos($s['title'] . ' ' . $s['description'], $q) !== false;
    $matchesCategory = $category === '' || $s['category'] === $category;
    return $matchesQuery && $matchesCategory;
}));
$selected = null;
$watchId = (string)($_GET['watch'] ?? '');
foreach ($stories as $story) {
    if ($story['id'] === $watchId) { $selected = $story; break; }
}
function e(string $value): string { return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
$categories = ['Romance','Drama','Series'];
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="After Hours — fictional, mature-audience stories featuring adult characters and responsible storytelling.">
<meta name="theme-color" content="#111014"><title><?= $selected ? e($selected['title']) . ' — ' : '' ?>After Hours</title>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<header class="topbar"><a class="brand" href="index.php"><span class="brand-mark">AH</span> AFTER HOURS</a>
<nav><a href="index.php">Discover</a><a href="index.php?category=Series">Series</a><a href="index.php?category=Romance">Romance</a><a href="index.php?category=Drama">Drama</a></nav>
<a class="vip-link" href="#vip">Explore VIP</a></header>
<main class="wrap">
<?php if (empty($_SESSION['age_attested'])): ?>
<section class="age-screen"><div class="age-card"><span class="age-symbol">18+</span><p class="eyebrow">ADULT AUDIENCE</p><h1>Before you enter</h1><p>This demo is intended for adults. The stories are fictional, feature clearly adult characters, and keep intimate scenes non-graphic. Access must be lawful in your location.</p>
<form method="post"><input type="hidden" name="action" value="age_confirm"><input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>"><button class="primary" type="submit">I am 18 or older — continue</button></form>
<p class="muted small">This self-attestation is a prototype interaction, not legally sufficient age verification. Stronger age assurance and server-side jurisdiction checks are required before public launch.</p></div></section>
<?php elseif ($selected): ?>
<a class="back" href="index.php">← Back to Discover</a><section class="watch-layout"><div class="player-placeholder"><div class="play-icon">▶</div><span>VIDEO PLAYBACK NOT CONNECTED</span></div><aside class="watch-info"><p class="eyebrow"><?= e($selected['category']) ?> · <?= e($selected['duration']) ?></p><h1><?= e($selected['title']) ?></h1><p><?= e($selected['description']) ?></p><span class="tier"><?= e($selected['tier']) ?></span><p class="muted small">Preview only. No video file is hosted or streamed by this build.</p></aside></section>
<?php else: ?>
<section class="hero"><div><p class="eyebrow">FICTIONAL STORIES · ENGLISH</p><h1>Stories worth<br><em>staying up for.</em></h1><p class="hero-copy">A curated world of cinematic adult fiction, relationship drama and connected short-form series.</p><div class="hero-stats"><span>NEW STORIES</span><span>ADULT CHARACTERS</span><span>RESPONSIBLE FICTION</span></div></div><div class="hero-art"><span>AFTER<br>HOURS</span><small>THE NEXT CHAPTER STARTS HERE</small></div></section>
<section class="toolbar"><form class="search" method="get"><input name="q" value="<?= e($q) ?>" placeholder="Search stories and series…" aria-label="Search stories"><button type="submit">Search</button></form><div class="filters"><a class="<?= $category===''?'active':'' ?>" href="index.php">All</a><?php foreach($categories as $c): ?><a class="<?= $category===$c?'active':'' ?>" href="?category=<?= rawurlencode($c) ?>"><?= e($c) ?></a><?php endforeach; ?></div></section>
<section class="section-head"><div><p class="eyebrow">CURATED FOR YOU</p><h2><?= $category ? e($category) : 'Discover stories' ?></h2></div><span class="muted"><?= count($filtered) ?> titles</span></section>
<div class="grid"><?php foreach($filtered as $s): ?><article class="story-card"><a class="poster poster-<?= e($s['art']) ?>" href="?watch=<?= rawurlencode($s['id']) ?>"><span class="poster-number"><?= e(str_pad((string)array_search($s,$stories,true)+1,2,'0',STR_PAD_LEFT)) ?></span><span class="poster-play">▶</span><span class="poster-duration"><?= e($s['duration']) ?></span></a><div class="card-body"><div class="card-meta"><span><?= e($s['category']) ?></span><span class="tier <?= $s['tier']==='VIP'?'gold':'' ?>"><?= e($s['tier']) ?></span></div><h3><a href="?watch=<?= rawurlencode($s['id']) ?>"><?= e($s['title']) ?></a></h3><p><?= e($s['description']) ?></p></div></article><?php endforeach; ?></div>
<?php if (!$filtered): ?><p class="empty">No stories match your search. Try another title or category.</p><?php endif; ?>
<section class="vip-panel" id="vip"><div><p class="eyebrow">MORE TO EXPLORE</p><h2>Unlock the full story.</h2><p>VIP is planned for extended episodes, complete series and an ad-light experience.</p></div><a class="primary disabled" aria-disabled="true" href="#vip">VIP checkout not connected</a></section>
<?php endif; ?>
</main>
<footer><span>AFTER HOURS · FICTIONAL ENTERTAINMENT</span><span>Adults only · Consent · Respect · Rights-cleared content</span><span class="muted">Demo build — not a live streaming or payment service.</span></footer>
</body></html>
