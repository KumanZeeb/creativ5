<?php
require 'config.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // GET untuk ambil semua galeri
    try {
        $stmt = $pdo->query("SELECT * FROM gallery ORDER BY id DESC");
        $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true,
            'data' => $data
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // POST untuk upload gambar
    try {
        $requiredFields = ['type', 'title', 'category', 'description'];
        foreach ($requiredFields as $field) {
            if (empty($_POST[$field])) {
                throw new Exception("Field '$field' is required.");
            }
        }

        if (!isset($_FILES['file'])) {
            throw new Exception('No file uploaded');
        }

        $file = $_FILES['file'];
        if ($file['error'] !== UPLOAD_ERR_OK) {
            throw new Exception('Upload error: ' . $file['error']);
        }

        $allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if (!in_array($file['type'], $allowedTypes)) {
            throw new Exception('Invalid file type. Only JPG, PNG, GIF allowed.');
        }

        $maxSize = 5 * 1024 * 1024;
        if ($file['size'] > $maxSize) {
            throw new Exception('File size exceeds 5MB limit.');
        }

        $validExtensions = ['jpg', 'jpeg', 'png', 'gif'];
        $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($extension, $validExtensions)) {
            throw new Exception('Invalid file extension.');
        }

        $filename = uniqid() . '_' . bin2hex(random_bytes(8)) . '.' . $extension;
        $uploadDir = __DIR__ . '/uploads';
        $uploadPath = $uploadDir . '/' . basename($filename);

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        if (!move_uploaded_file($file['tmp_name'], $uploadPath)) {
            throw new Exception('Failed to move uploaded file.');
        }

        $stmt = $pdo->prepare("
            INSERT INTO gallery 
            (type, title, category, description, url, highlight, stats)
            VALUES (:type, :title, :category, :description, :url, :highlight, :stats)
        ");

        $stmt->execute([
            ':type' => $_POST['type'],
            ':title' => $_POST['title'],
            ':category' => $_POST['category'],
            ':description' => $_POST['description'],
            ':url' => '/uploads/' . $filename,
            ':highlight' => isset($_POST['highlight']) ? 1 : 0,
            ':stats' => $_POST['stats'] ?? null
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'File uploaded successfully.',
            'data' => [
                'type' => $_POST['type'],
                'title' => $_POST['title'],
                'category' => $_POST['category'],
                'description' => $_POST['description'],
                'url' => '/uploads/' . $filename,
                'highlight' => isset($_POST['highlight']) ? 1 : 0,
                'stats' => $_POST['stats'] ?? ''
            ]
        ]);
    } catch (Exception $e) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }

} else {
    // Kalau bukan GET/POST
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Only GET and POST requests are allowed.'
    ]);
}
