<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Only POST requests are allowed.']);
    exit;
}

$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid JSON payload.']);
    exit;
}

$requiredFields = ['business', 'painPoint', 'audience', 'goal', 'budget', 'contact'];
foreach ($requiredFields as $field) {
    if (!isset($data[$field]) || trim((string) $data[$field]) === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please fill in all fields before submitting.']);
        exit;
    }
}

$score = min(95, 60 + (strlen((string) $data['painPoint']) % 10) * 3 + (strlen((string) $data['goal']) % 8));

$recommendations = [
    'Launch a modern and mobile-friendly website with a clear conversion path.',
    'Use AI-assisted content, SEO, and local marketing to reach more customers.',
    'Create a simple lead funnel focused on ' . trim((string) $data['goal']) . ' with social proof and follow-up.',
    'Add referral and retention automation to increase repeat sales and partner growth.'
];

$report = [
    'summary' => trim((string) $data['business']) . ' can grow faster by combining digital visibility, smart marketing, and a strong website plan for ' . trim((string) $data['audience']) . '.',
    'recommendations' => $recommendations,
    'score' => $score
];

$storageDir = __DIR__ . '/data';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0777, true);
}

$storageFile = $storageDir . '/submissions.json';
$submissions = [];
if (file_exists($storageFile)) {
    $existing = file_get_contents($storageFile);
    $submissions = json_decode($existing, true) ?: [];
}

$submissions[] = [
    'submitted_at' => date('c'),
    'data' => $data,
    'report' => $report
];

file_put_contents($storageFile, json_encode($submissions, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

echo json_encode([
    'success' => true,
    'message' => 'Assessment submitted successfully via PHP backend.',
    'report' => $report
]);
