<?php
require  __DIR__ . '/../../../autoload.php';

use Application\Mail;
use Application\Database;
use Application\Page;
use Application\Verifier;

$database = new Database('prod');
$page = new Page();

$mail = new Mail($database->getDb());

$verifier = new Verifier();
// added ?? '' to this line to fix error for empty authorization header error
$verifier->decode($_SERVER['HTTP_AUTHORIZATION'] ?? '');

// check if the user is authenticated already
if (!$verifier->userId){
    header('401 Unauthorized');
    echo json_encode(["error" => "Unauthorized"]);
    exit;
}

// runs only after user is authenticated
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    if (array_key_exists('name', $data) && array_key_exists('message', $data)) {
        $id = $mail->createMail($data['name'], $data['message'], $verifier->userId, $verifier->role);
        $page->item(array("id" => $id));
    } else {
        $page->badRequest();
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // $page->item($mail->listMail());
    $page->item($mail->listMail($verifier->userId, $verifier->role));
} else {
    $page->badRequest();
}