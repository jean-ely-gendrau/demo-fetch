<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$endpoint = isset($_GET['endpoint']) ? $_GET['endpoint'] : 'random';
$query = http_build_query($_GET);

// On suprimme le paramètre endpoint pour ne pas l'inclure dans la requête finale
unset($_GET['endpoint']);
$query = http_build_query($_GET);

$url = 'https://bored-api.appbrewery.com/' . $endpoint;
if (!empty($query)) {
    $url .= '?' . $query;
}

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$result = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

http_response_code($httpCode);
echo $result;
