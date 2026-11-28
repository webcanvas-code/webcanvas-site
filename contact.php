<?php
error_reporting(0); // Wyłącz raportowanie błędów, aby nie psuć JSON-a
header('Content-Type: application/json');

// Konfiguracja
$to = 'kontakt@web-canvas.pl';
$subject_prefix = 'Nowe zgłoszenie ze strony WebCanvas: ';

// ---------- Ochrona przed spamem ----------
// Klucz podpisu tokenów powstaje z danych serwera, więc nie ma go w publicznym repozytorium.
$secret = hash('sha256', __DIR__ . '|' . php_uname('n') . '|webcanvas-form-v1');
$min_age = 3;          // szybsza wysyłka po wczytaniu formularza = bot
$max_age = 6 * 3600;   // token ważny 6 godzin

// Log zablokowanych prób, poza katalogiem strony (niedostępny z przeglądarki)
function spam_log($reason) {
    $line = date('c') . "\t" . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\t" . $reason . "\t" . mb_substr(str_replace(["\r", "\n", "\t"], ' ', ($_POST['email'] ?? '') . ' | ' . ($_POST['name'] ?? '') . ' | ' . ($_POST['message'] ?? '')), 0, 300) . "\n";
    @file_put_contents(dirname(__DIR__) . '/form-blocked.log', $line, FILE_APPEND | LOCK_EX);
}
// Botowi odpowiadamy „wysłano”, żeby nie próbował dalej
function fake_ok($reason) {
    spam_log($reason);
    http_response_code(200);
    echo json_encode(["success" => "true", "message" => "Wiadomość została wysłana."]);
    exit;
}

// GET /contact.php?token — podpisany znacznik czasu dla formularza
if ($_SERVER["REQUEST_METHOD"] === "GET" && isset($_GET['token'])) {
    header('Cache-Control: no-store');
    $t = time();
    echo json_encode(["t" => $t, "s" => hash_hmac('sha256', (string)$t, $secret)]);
    exit;
}

// Sprawdzenie metody żądania
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Pobranie typu formularza
    $form_type = $_POST['form_type'] ?? 'contact';
    if (!in_array($form_type, ['contact', 'wizard'], true)) fake_ok('form_type');

    // 1. Pułapka: ukryte pole musi zostać puste
    if (!empty($_POST['website'])) fake_ok('honeypot');

    // 2. Token: musi pochodzić z tej strony, nie za szybko i nie za stary
    $t = (int)($_POST['t'] ?? 0);
    $sig = (string)($_POST['s'] ?? '');
    if (!$t || !hash_equals(hash_hmac('sha256', (string)$t, $secret), $sig)) fake_ok('no-token');
    $age = time() - $t;
    if ($age < $min_age) fake_ok('too-fast');
    if ($age > $max_age) {
        http_response_code(400);
        echo json_encode(["success" => "false", "message" => "Formularz był otwarty zbyt długo. Odśwież stronę i wyślij jeszcze raz."]);
        exit;
    }

    // 3. Treść: linki i obce alfabety to prawie zawsze spam
    $all_text = ($_POST['name'] ?? '') . ' ' . ($_POST['message'] ?? '') . ' ' . ($_POST['company'] ?? '') . ' ' . ($_POST['app_description'] ?? '');
    if (preg_match_all('~(https?://|www\.|\[url|<a\s)~i', $all_text) > 1) fake_ok('links');
    if (preg_match('~(https?://|www\.)~i', $_POST['name'] ?? '')) fake_ok('link-in-name');
    if (preg_match('/[\p{Cyrillic}\p{Han}\p{Hiragana}\p{Katakana}\p{Hangul}\p{Arabic}\p{Thai}]/u', $all_text)) fake_ok('script');

    // 4. Limit: najwyżej 5 wysyłek na godzinę z jednego adresu IP
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $rl_file = rtrim(sys_get_temp_dir(), '/') . '/wc-form-' . md5($ip . $secret);
    $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($rl_file))), fn($x) => $x > time() - 3600);
    if (count($hits) >= 5) {
        spam_log('rate-limit');
        http_response_code(429);
        echo json_encode(["success" => "false", "message" => "Za dużo wiadomości w krótkim czasie. Spróbuj za godzinę albo zadzwoń: 739 043 596."]);
        exit;
    }
    $hits[] = time();
    @file_put_contents($rl_file, implode(',', $hits), LOCK_EX);

    // Dane wspólne
    $email_input = $_POST["email"] ?? '';
    $from = filter_var(trim($email_input), FILTER_SANITIZE_EMAIL);
    
    // Walidacja email
    $errors = [];
    if (!filter_var($from, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Nieprawidłowy adres email.";
    }

    $email_content = "";
    $subject = "";

    if ($form_type === 'contact') {
        // --- LOGIKA FORMULARZA KONTAKTOWEGO ---
        // Usuń znaki nowej linii, bo imię trafia do tematu maila (header injection)
        $name = mb_substr(str_replace(["\r", "\n"], ' ', strip_tags(trim($_POST["name"] ?? ''))), 0, 100);
        $message = trim($_POST["message"] ?? '');

        if (empty($name)) $errors[] = "Pole Imię i Nazwisko jest wymagane.";
        if (empty($message)) $errors[] = "Treść wiadomości jest wymagana.";
        if (empty($_POST['consent'])) $errors[] = "Zaznacz zgodę na przetwarzanie danych.";
        $message = mb_substr($message, 0, 5000);

        $subject = $subject_prefix . $name;
        $email_content = "Otrzymałeś nową wiadomość z formularza kontaktowego:\n\n";
        $email_content .= "Imię i Nazwisko: $name\n";
        $email_content .= "Email: $from\n";
        $project_type = mb_substr(strip_tags(trim($_POST['project_type'] ?? '')), 0, 100);
        if ($project_type !== '') $email_content .= "Rodzaj projektu: $project_type\n";
        // Źródło wizyty (UTM, gclid) z ukrytego pola, żeby było widać zapytania z reklam
        $tracking = mb_substr(strip_tags(trim($_POST['tracking'] ?? '')), 0, 1500);
        $email_content .= "\nWiadomość:\n$message\n\n";
        if ($tracking !== '') $email_content .= "ŹRÓDŁO (UTM / gclid)\n$tracking\n\n";

    } elseif ($form_type === 'wizard') {
        // --- KREATOR WYCENY (/wycena.html) ---
        $clean = function ($v, $max = 200) {
            if (is_array($v)) $v = implode(', ', $v);
            return mb_substr(trim(strip_tags((string)$v)), 0, $max);
        };
        $line = function ($v) use ($clean) { return str_replace(["\r", "\n"], ' ', $clean($v)); };

        $name = $line($_POST['name'] ?? '');
        $service = $line($_POST['service'] ?? '');
        if (empty($name)) $errors[] = "Pole Imię jest wymagane.";
        if (empty($service)) $errors[] = "Wybierz usługę.";

        $fields = [
            'Usługa' => 'service',
            'Liczba podstron' => 'pages',
            'Cel strony' => 'goal',
            'Liczba produktów' => 'products',
            'Funkcje' => 'features',
            'Problemy obecnej strony' => 'problems',
            'Kanały marketingu' => 'channels',
            'Budżet na projekt (netto)' => 'budget',
            'Budżet miesięczny' => 'budget_monthly',
            'Obecna strona' => 'url',
            'Materiały klienta' => 'materials',
            'Termin' => 'timeline',
            'Szacunek pokazany klientowi' => 'estimate',
        ];

        $subject = "Kreator wyceny: $service, $name";
        $email_content = "Nowe zapytanie z kreatora wyceny (web-canvas.pl/wycena.html)\n\n";
        $email_content .= "KONTAKT\n";
        $email_content .= "Imię: $name\n";
        $company_name = $line($_POST['company'] ?? '');
        if ($company_name !== '') $email_content .= "Firma: $company_name\n";
        $email_content .= "Email: $from\n";
        $phone = $line($_POST['phone'] ?? '');
        if ($phone !== '') $email_content .= "Telefon: $phone\n";
        $pref = $line($_POST['contact_pref'] ?? '');
        if ($pref !== '') $email_content .= "Preferowany kontakt: $pref\n";

        $email_content .= "\nPROJEKT\n";
        foreach ($fields as $label => $key) {
            if (!isset($_POST[$key])) continue;
            $val = $line($_POST[$key], 500);
            if ($val !== '') $email_content .= "$label: $val\n";
        }
        $app = $clean($_POST['app_description'] ?? '', 3000);
        if ($app !== '') $email_content .= "\nOpis aplikacji:\n$app\n";
        $message = $clean($_POST['message'] ?? '', 3000);
        if ($message !== '') $email_content .= "\nDodatkowe informacje:\n$message\n";

        $tracking = $clean($_POST['tracking'] ?? '', 1500);
        if ($tracking !== '') $email_content .= "\nŹRÓDŁO (UTM)\n$tracking\n";
    }

    // Jeśli są błędy, zwróć je
    if (!empty($errors)) {
        http_response_code(400);
        echo json_encode(["success" => "false", "message" => implode(" ", $errors)]);
        exit;
    }

    // Nagłówki - Ustawiamy 'From' na adres serwera, a 'Reply-To' na adres klienta
    // Zapobiega to odrzucaniu maili przez filtry antyspamowe
    $headers = "From: WebCanvas Form <$to>\r\n";
    $headers .= "Reply-To: $from\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    // Wysłanie maila
    if (mail($to, $subject, $email_content, $headers)) {
        http_response_code(200);
        echo json_encode(["success" => "true", "message" => "Wiadomość została wysłana."]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => "false", "message" => "Błąd serwera. Nie udało się wysłać wiadomości."]);
    }

} else {
    // Nieprawidłowa metoda
    http_response_code(403);
    echo json_encode(["success" => "false", "message" => "Wystąpił problem z przesłaniem formularza."]);
}
?>
