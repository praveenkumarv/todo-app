<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once "config/db.php";
require_once "controllers/TodoController.php";

$db = (new DB())->connect();
if (!$db) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}
$controller = new TodoController($db);

$method = $_SERVER['REQUEST_METHOD'];
$request = $_SERVER['REQUEST_URI'];

// Simple routing
$path = explode("/", trim($request, "/"));

// Example: /api-todo/index.php/todos/1
$resource = $path[2] ?? null;
$id = $path[3] ?? null;

// Read input JSON
$input = json_decode(file_get_contents("php://input"), true);

if ($resource === "todos") {
    switch ($method) {
        case "GET":
            $controller->getTodos();
            break;

        case "POST":
            $controller->createTodo($input);
            break;

        case "PUT":
            $controller->updateTodo($id);
            break;

        case "DELETE":
            $controller->deleteTodo($id);
            break;

        default:
            echo json_encode(["error" => "Invalid method"]);
    }
} else {
    echo json_encode(["error" => "Invalid route"]);
}