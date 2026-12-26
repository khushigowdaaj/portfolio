<?php
// Receives the form, validates it on the server and displays the result.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

function field($key) {
    return (isset($_POST[$key]) && is_string($_POST[$key])) ? trim($_POST[$key]) : '';
}
function e($text) {
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

$name    = field('name');
$email   = field('email');
$mobile  = field('mobile');
$gender  = field('gender');
$dob     = field('dob');
$course  = field('course');
$address = field('address');

$errors = [];
if (!preg_match('/^[A-Za-z][A-Za-z .]{1,59}$/', $name)) $errors[] = 'Enter a valid name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))         $errors[] = 'Enter a valid email address.';
if (!preg_match('/^[6-9][0-9]{9}$/', $mobile))          $errors[] = 'Enter a valid 10-digit mobile number.';
if (!in_array($gender, ['Female', 'Male', 'Other'], true)) $errors[] = 'Select a gender.';
$date = DateTime::createFromFormat('!Y-m-d', $dob);
if (!$date || $date->format('Y-m-d') !== $dob || $date >= new DateTime('today')) $errors[] = 'Enter a valid date of birth.';
if ($course === '')                                     $errors[] = 'Select a course.';
if (strlen($address) < 10 || strlen($address) > 1000)   $errors[] = 'Enter a complete address.';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= $errors ? 'Please check your details' : 'Registration Successful' ?></title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="page">
  <aside class="side">
    <p class="script"><?= $errors ? 'Almost there' : 'Thank you ♡' ?></p>
    <h1><?= $errors ? 'Check your details' : 'Registration Successful' ?></h1>
    <p><?= $errors ? 'Some information needs to be corrected.' : 'Your application has been received.' ?></p>
  </aside>
  <main class="main">
    <div class="card">
    <?php if ($errors): ?>
      <h2>Please fix these</h2>
      <div class="alert"><ul>
        <?php foreach ($errors as $error): ?><li><?= e($error) ?></li><?php endforeach; ?>
      </ul></div>
      <a class="btn" href="javascript:history.back()">← Back to form</a>
    <?php else: ?>
      <h2>Student <em>Details</em></h2>
      <table>
        <tr><th>Student Name</th><td><?= e($name) ?></td></tr>
        <tr><th>Email ID</th><td><?= e($email) ?></td></tr>
        <tr><th>Mobile Number</th><td><?= e($mobile) ?></td></tr>
        <tr><th>Gender</th><td><?= e($gender) ?></td></tr>
        <tr><th>Date of Birth</th><td><?= e($date->format('d F Y')) ?></td></tr>
        <tr><th>Course</th><td><?= e($course) ?></td></tr>
        <tr><th>Address</th><td><?= nl2br(e($address)) ?></td></tr>
      </table>
      <div class="actions">
        <a class="btn" href="../ResumeWebsite/index.html">Next: Resume Website →</a>
        <a class="btn ghost" href="index.html">New registration</a>
        <button class="btn ghost" onclick="window.print()">Print</button>
      </div>
    <?php endif; ?>
    </div>
  </main>
</div>
</body>
</html>
