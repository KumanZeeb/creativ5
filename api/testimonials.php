<?php
require 'config.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Tangani OPTIONS (preflight CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM testimonials ORDER BY id DESC");
            $response = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['data' => $response]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to fetch testimonials: ' . $e->getMessage()]);
        }
        break;

    case 'POST':
        // Handle file upload
        if (empty($_FILES['avatar'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Avatar file is required']);
            exit;
        }

        // Validasi input
        if (
            empty($_POST['name']) ||
            empty($_POST['role']) ||
            empty($_POST['message'])
        ) {
            http_response_code(400);
            echo json_encode(['error' => 'All fields are required']);
            exit;
        }

        try {
            // Upload file
            $uploadDir = __DIR__ . '/uploads/';
            if (!file_exists($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }

            $fileName = uniqid() . '_' . basename($_FILES['avatar']['name']);
            $targetPath = $uploadDir . $fileName;

            if (!move_uploaded_file($_FILES['avatar']['tmp_name'], $targetPath)) {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to upload avatar']);
                exit;
            }

            // Simpan ke database
            $stmt = $pdo->prepare("INSERT INTO testimonials (name, role, avatar, message) VALUES (?, ?, ?, ?)");
            $stmt->execute([
                $_POST['name'],
                $_POST['role'],
                $fileName, // Simpan nama file saja
                $_POST['message']
            ]);

            $id = $pdo->lastInsertId();
            $stmt = $pdo->prepare("SELECT * FROM testimonials WHERE id = ?");
            $stmt->execute([$id]);
            $newTesti = $stmt->fetch(PDO::FETCH_ASSOC);

            echo json_encode([
                'success' => true,
                'data' => [
                    ...$newTesti,
                    'avatar' => $fileName // Atau URL lengkap jika perlu
                ]
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to add testimonial: ' . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? (int) $_GET['id'] : null;

        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing or invalid ID parameter']);
            exit;
        }

        try {
            $stmt = $pdo->prepare("DELETE FROM testimonials WHERE id = ?");
            $stmt->execute([$id]);

            if ($stmt->rowCount() > 0) {
                echo json_encode(['success' => true, 'message' => 'Testimonial deleted successfully']);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Testimonial not found']);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to delete testimonial: ' . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}