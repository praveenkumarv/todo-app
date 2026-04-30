<?php
class DB {
    private $host = "127.0.0.1";
    private $port = "3307"; // 👈 add port here
    private $db_name = "todo";
    private $username = "root";
    private $password = "";

    public function connect() {
        $conn = null;

        try {
            $dsn = "mysql:host={$this->host};port={$this->port};dbname={$this->db_name}";
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ];

            $conn = new PDO($dsn, $this->username, $this->password, $options);

            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        } catch (PDOException $e) {
            die("DB Connection Failed: " . $e->getMessage()); // 👈 better debugging
        }

        return $conn;
    }
}