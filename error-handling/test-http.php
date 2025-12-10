<?php
header('Access-Control-Allow-Origin: *');
$type = $_GET['type'] ?? '200';

switch ($type) {
    case '200':
        http_response_code(200);
        header('Content-Type: application/json');
        echo json_encode(['message' => 'Succès (200)', 'status' => 200]);
        break;
    case '404':
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Non trouvé (404)', 'status' => 404]);
        break;
    case '500':
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Erreur serveur (500)', 'status' => 500]);
        break;
    case '401':
        http_response_code(401);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Non autorisé (401)', 'status' => 401]);
        break;
    case '403':
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Interdit (403)', 'status' => 403]);
        break;
    case 'timeout':
        sleep(5); // Simule un délai de 5 secondes
        http_response_code(200);
        header('Content-Type: application/json');
        echo json_encode(['message' => 'Réponse après délai (timeout)', 'status' => 200]);
        break;
    case 'json-error':
        http_response_code(200);
        header('Content-Type: text/html');
        echo '<html><body>Ce n\'est pas du JSON !</body></html>';
        break;
    default:
        http_response_code(400);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Type inconnu', 'status' => 400]);
}
