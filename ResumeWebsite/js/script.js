// Shows the content of data.js on every page and adds the interactions.
var STORE_KEY = "resumeDraft";

// Use the browser draft only if it is newer than the published data.js
function getData() {
  try {
    var draft = JSON.parse(localStorage.getItem(STORE_KEY));
    if (draft && draft.updated > window.SITE_DATA.updated) return $.extend({}, window.SITE_DATA, draft);
  } catch (e) { /* storage not available */ }
  return $.extend(true, {}, window.SITE_DATA);
}

$(function () {
  var data = getData();

  // Plain text fields (.text() keeps typed HTML from running)
  $("[data-text]").each(function () {
    var value = data[$(this).data("text")];
    $(this).text(value || "—");
  });

  // Comma separated lists
  $("[data-list]").each(function () {
    var $ul = $(this);
    $.each((data[$ul.data("list")] || "").split(","), function (i, item) {
      if (item.trim()) $("<li>").text(item.trim()).appendTo($ul);
    });
  });

  // Education, projects, experience, achievements
  $("[data-entries]").each(function () {
    var $box = $(this);
    $.each(data[$box.data("entries")] || [], function (i, item) {
      $("<div class='entry'>")
        .append($("<h3>").text(item.title), $("<small>").text(item.meta), $("<p>").text(item.text))
        .appendTo($box);
    });
  });

  // Project cards with photos
  $.each(data.projects, function (i, p) {
    var $body = $("<div>").append($("<span class='tag'>").text(p.meta), $("<h3>").text(p.title), $("<p>").text(p.text));
    var $img = $("<img>").attr({ src: p.photo || "images/project-web.svg", alt: p.title });
    $("<article class='card project'>").append($("<div class='screen'>").append($img), $body).appendTo("#projectList");
  });

  $("#photo").attr("src", data.photo);
  $("#aboutPhoto").attr("src", data.aboutPhoto || data.photo);
  $.each([1, 2, 3], function (i, n) {
    $("#gallery" + n).attr("src", data["gallery" + n] || "images/gallery" + n + ".svg");
  });
  $("#nProjects").text(data.projects.length);
  $("#nSkills").text(data.skills.split(",").filter(function (s) { return s.trim(); }).length);
  $("#nAchievements").text(data.achievements.length);
  $(".year").text(new Date().getFullYear());

  // Menu, active link and animations
  $('.menu a[href="' + $("body").data("page") + '"]').addClass("active");
  $(".toggle").on("click", function () { $(".menu").toggleClass("open"); });
  $(".project, .resume .card").hide().fadeIn(800);
  $("#print").on("click", function () { window.print(); });
  $("#toggleDeclaration").on("click", function () {
    var hidden = $("#declaration").prop("hidden");
    $("#declaration").prop("hidden", !hidden);
    $(this).text(hidden ? "Hide declaration" : "Show declaration");
  });

  // Contact form validation
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var rules = [
      ["#cname", function (v) { return v.length >= 2; }, "Enter your name."],
      ["#cemail", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, "Enter a valid email."],
      ["#cmsg", function (v) { return v.length >= 10; }, "Write at least 10 characters."]
    ];
    var ok = true;
    $.each(rules, function (i, r) {
      var $f = $(r[0]), good = r[1]($f.val().trim());
      $f.toggleClass("invalid", !good).siblings(".error").text(good ? "" : r[2]);
      if (!good) ok = false;
    });
    if (!ok) return;
    var body = $("#cmsg").val() + "\n\nFrom: " + $("#cname").val() + " (" + $("#cemail").val() + ")";
    $(".success").prop("hidden", false);
    location.href = "mailto:" + data.email + "?subject=" + encodeURIComponent("Message from my website") + "&body=" + encodeURIComponent(body);
  });
});
