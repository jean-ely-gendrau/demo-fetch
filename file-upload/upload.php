<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$response = [
    'files' => [],
    'form' => [],
    'headers' => getallheaders(),
    'method' => $_SERVER['REQUEST_METHOD'],
    'success' => false
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Récupère les fichiers uploadés
    foreach ($_FILES as $key => $file) {
        $response['files'][$key] = [
            'name' => $file['name'],
            'type' => $file['type'],
            'size' => $file['size'],
            'error' => $file['error']
        ];
    }
    // Récupère les champs du formulaire
    foreach ($_POST as $key => $value) {
        $response['form'][$key] = $value;
    }
    // Ajoute l'URL d'accès à la page d'upload ou au fichier upload.php
    $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    $script = dirname($_SERVER['SCRIPT_NAME']);
    $url = rtrim($protocol . '://' . $host . $script, '/') . '/';
    $response['url'] = $url;
    $response['success'] = true;
    http_response_code(200);
} else {
    $response['error'] = 'Méthode non autorisée';
    http_response_code(405);
}

echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
