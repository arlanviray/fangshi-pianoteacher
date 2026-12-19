<?php

    // Import PHPMailer classes
    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\Exception;
    use PHPMailer\PHPMailer\SMTP;

    require "vendor/phpmailer/src/PHPMailer.php";
    require "vendor/phpmailer/src/Exception.php";
    require "vendor/phpmailer/src/SMTP.php";
    require "vendor/Autoloader.php";

    header("Content-Type: application/json; charset=UTF-8");

    // The contact page shows "message" as HTML, so it must never contain anything the visitor typed.
    // Every reply is HTTP 200 so the page always shows it.
    function respond($sent, $message) {
        echo json_encode(["sent" => $sent, "message" => $message]);
        exit;
    }

    // Only accept POST requests
    if ($_SERVER["REQUEST_METHOD"] !== "POST") {
        http_response_code(405);
        respond(false, "Method not allowed.");
    }

    // The SMTP login is shared with creativewiz.uk and kept in /_private/mail.php at the top of the
    // hosting space, outside Git and blocked from the web. This site lives in
    // /_lifangviray/fangshi-onlinemandarin, two folders below it.
    $configFile = __DIR__ . "/../../_private/mail.php";
    if (!is_readable($configFile)) {
        error_log("ContactEnquiry: missing mail config at " . $configFile);
        respond(false, "Something went wrong!<br>Please try again later.");
    }
    $config = require $configFile;

    $input   = json_decode(file_get_contents("php://input"), true);
    $name    = trim((string) ($input["name"] ?? ""));
    $email   = trim((string) ($input["email"] ?? ""));
    $message = trim((string) ($input["message"] ?? ""));

    // Server-side validation (the browser checks can be bypassed)
    if ($name === "" || $email === "" || $message === "") {
        respond(false, "Please fill in your name, email address and message.");
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(false, "Please enter a valid email address.");
    }
    if (mb_strlen($name) > 100 || mb_strlen($email) > 254 || mb_strlen($message) > 5000) {
        respond(false, "Your message is too long.");
    }

    // Escape everything that goes into the HTML email
    $safeName    = htmlspecialchars($name, ENT_QUOTES, "UTF-8");
    $safeEmail   = htmlspecialchars($email, ENT_QUOTES, "UTF-8");
    $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, "UTF-8"));

    try {
        $mail = new PHPMailer(true);

        // Authentication with SMTP
        $mail->isSMTP();
        $mail->SMTPAuth = true;
        $mail->Host = $config["host"];
        $mail->Port = $config["port"];
        $mail->Username = $config["username"];
        $mail->Password = $config["password"];
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;

        $mail->setFrom($config["from_email"], "FangShi");
        $mail->addAddress("arlan.viray@gmail.com", "Arlan Viray");
        $mail->addAddress("lifangviray@gmail.com", "Lifang Viray");
        $mail->addReplyTo($email, $name);
        $mail->CharSet = "UTF-8";
        $mail->Encoding = "base64";
        $mail->isHTML(true);
        // A separate subject per site and visitor, so Gmail does not merge enquiries into one conversation
        $mail->Subject = "FangShi enquiry from " . $name;
        $mail->Body = "<b>Name:</b> " . $safeName . "<br><b>Email:</b> " . $safeEmail . "<br><b>Message:</b><br>" . $safeMessage;
        $mail->AltBody = "Name: " . $name . "\nEmail: " . $email . "\nMessage:\n" . $message;
        $mail->send();

        respond(true, "Thank you for contacting me!<br>I'll get back to you very soon.");

    } catch (Exception $e) {
        error_log("ContactEnquiry: " . $mail->ErrorInfo);
        respond(false, "Something went wrong!<br>Please try again later.");
    }
