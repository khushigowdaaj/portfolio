// Browser-side validation (PHP checks everything again on the server).

// Returns an error message for a field, or "" if the value is valid.
function checkField(name, value) {
  value = (value || "").trim();
  if (name === "name" && !/^[A-Za-z][A-Za-z .]{1,59}$/.test(value)) return "Use letters only.";
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  if (name === "mobile" && !/^[6-9]\d{9}$/.test(value)) return "Enter a valid 10-digit number.";
  if (name === "gender" && !value) return "Select your gender.";
  if (name === "dob" && (!value || new Date(value) >= new Date())) return "Enter a valid past date.";
  if (name === "course" && !value) return "Select a course.";
  if (name === "address" && value.length < 10) return "Enter your full address.";
  return "";
}

$(function () {
  // jQuery: validate one field and show the message under it
  function validate(name) {
    var $input = $('[name="' + name + '"]');
    var value = name === "gender" ? $input.filter(":checked").val() : $input.val();
    var message = checkField(name, value);
    $input.closest(".field").find(".error").text(message);
    $input.toggleClass("invalid", !!message);
    return !message;
  }

  $("#regForm").on("submit", function (e) {
    var ok = true;
    $.each(["name", "email", "mobile", "gender", "dob", "course", "address"], function (i, n) {
      if (!validate(n)) ok = false;
    });
    if (!ok) {
      e.preventDefault();
      $(".invalid").first().trigger("focus");
    }
  });

  $("#regForm").on("blur change", "input, select, textarea", function () { validate(this.name); });
  $("#regForm").on("reset", function () {
    $(".error").text("");
    $(".invalid").removeClass("invalid");
    $("#count").text(0);
  });

  $("#mobile").on("input", function () { this.value = this.value.replace(/\D/g, ""); });
  $("#address").on("input", function () { $("#count").text(this.value.length); });
  $(".card").hide().fadeIn(700);
});
