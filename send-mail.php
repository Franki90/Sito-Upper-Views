<?php

$recipientEmail = getenv('UPPER_VIEWS_CONTACT_EMAIL');
if (!$recipientEmail) {
    $recipientEmail = 'info@upperviews.ch';
}

$fromEmail = getenv('UPPER_VIEWS_FROM_EMAIL');
if (!$fromEmail) {
    $fromEmail = 'no-reply@upperviews.ch';
}

$redirectBase = 'contatti.html';

function uv_redirect($base, $status)
{
    $target = $base . '?status=' . rawurlencode($status);
    $safeTarget = htmlspecialchars($target, ENT_QUOTES, 'UTF-8');

    echo "<!doctype html><html><head><meta charset='utf-8'><meta http-equiv='refresh' content='0;url={$safeTarget}'><title>Redirect</title></head><body><script>window.location.href=" . json_encode($target) . ";</script></body></html>";
    exit;
}

function uv_clean_line($value)
{
    $value = str_replace(array("\r", "\n"), ' ', (string)$value);
    return trim($value);
}

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    uv_redirect($redirectBase, 'invalid');
}

$honeypot = isset($_POST['website']) ? trim((string)$_POST['website']) : '';
if ($honeypot !== '') {
    uv_redirect($redirectBase, 'spam');
}

$name = uv_clean_line(isset($_POST['name']) ? $_POST['name'] : '');
$surname = uv_clean_line(isset($_POST['surname']) ? $_POST['surname'] : '');
$email = filter_var((string)(isset($_POST['email']) ? $_POST['email'] : ''), FILTER_SANITIZE_EMAIL);
$phone = uv_clean_line(isset($_POST['phone']) ? $_POST['phone'] : '');
$service = uv_clean_line(isset($_POST['service']) ? $_POST['service'] : '');
$goals = trim((string)(isset($_POST['goals']) ? $_POST['goals'] : ''));
$budget = uv_clean_line(isset($_POST['budget']) ? $_POST['budget'] : '');
$privacy = (string)(isset($_POST['privacy']) ? $_POST['privacy'] : '');

if (
    $name === '' ||
    $surname === '' ||
    $email === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $service === '' ||
    $goals === '' ||
    $budget === '' ||
    $privacy !== 'accepted'
) {
    uv_redirect($redirectBase, 'invalid');
}

$subject = 'Nuova richiesta Upper Views - ' . $service;
$messageLines = array(
    'Nuova richiesta dal sito Upper Views',
    '',
    'Nome: ' . $name,
    'Cognome: ' . $surname,
    'Email / email aziendale: ' . $email,
    'Telefono: ' . ($phone !== '' ? $phone : 'Non indicato'),
    'Servizio richiesto: ' . $service,
    'Budget indicativo: ' . $budget,
    '',
    'Obiettivi:',
    $goals,
);

$headers = array(
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Upper Views Website <' . $fromEmail . '>',
    'Reply-To: ' . $email,
);

$sent = @mail(
    $recipientEmail,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    implode("\r\n", $messageLines),
    implode("\r\n", $headers)
);

uv_redirect($redirectBase, $sent ? 'sent' : 'error');
