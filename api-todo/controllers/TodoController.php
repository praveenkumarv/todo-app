<?php
class TodoController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    // GET /todos
    public function getTodos() {
        $stmt = $this->conn->query("SELECT * FROM todos ORDER BY id DESC");
        $todos = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($todos);
    }

    // POST /todos
    public function createTodo($data) {
        $stmt = $this->conn->prepare(
            "INSERT INTO todos (text, completed) VALUES (:text, 0)"
        );

        $stmt->execute([
            ":text" => $data["text"]
        ]);

        echo json_encode(["message" => "Todo created"]);
    }

    // PUT /todos/{id}
    public function updateTodo($id) {
        $stmt = $this->conn->prepare(
            "UPDATE todos SET completed = NOT completed WHERE id = :id"
        );

        $stmt->execute([":id" => $id]);

        echo json_encode(["message" => "Todo updated"]);
    }

    // DELETE /todos/{id}
    public function deleteTodo($id) {
        $stmt = $this->conn->prepare(
            "DELETE FROM todos WHERE id = :id"
        );

        $stmt->execute([":id" => $id]);

        echo json_encode(["message" => "Todo deleted"]);
    }
}