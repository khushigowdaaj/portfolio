// The "Edit Details" page: type information, upload photos, download data.js.
$(function () {
  var data = getData();
  var $form = $("#editor");

  // [key, label, long text?]
  var groups = {
    "About me": [["name", "Full name"], ["headline", "Headline"], ["intro", "Short introduction", 1], ["objective", "Career objective", 1], ["quote", "Favourite quote", 1]],
    "Contact": [["email", "Email"], ["phone", "Phone"], ["location", "Location"], ["links", "LinkedIn / GitHub links"]],
    "Bio-data": [["dob", "Date of birth"], ["gender", "Gender"], ["father", "Father's name"], ["mother", "Mother's name"], ["nationality", "Nationality"], ["address", "Address", 1]],
    "Skills and interests (separate with commas)": [["skills", "Technical skills"], ["softSkills", "Soft skills"], ["languages", "Languages"], ["hobbies", "Hobbies"]]
  };
  var sections = {
    education: ["Education", "Degree / class", "College and year", "Marks / details"],
    projects: ["Projects", "Project name", "Category", "Description"],
    experience: ["Experience", "Role", "Company and duration", "What you did"],
    achievements: ["Achievements & Certificates", "Title", "Organiser and date", "Details"]
  };

  function save() {
    data.updated = Date.now();
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
      $("#status").text("Draft saved in this browser.");
    } catch (e) {
      $("#status").text("Draft too large to save here. Click Download data.js now.");
    }
  }

  function input(label, value, long, onChange) {
    var $i = long ? $("<textarea>") : $("<input type='text'>");
    $i.val(value).on("input", function () { onChange(this.value); save(); });
    return $("<div class='field'>").append($("<label>").text(label).append($i));
  }

  // Resize a photo so data.js stays small
  function photoInput(label, current, onChange) {
    var $img = $("<img class='preview' alt=''>").attr("src", current || "images/project-web.svg");
    var $file = $("<input type='file' accept='image/*'>").on("change", function () {
      var file = this.files[0];
      if (!file) return;
      var url = URL.createObjectURL(file), pic = new Image();
      pic.onload = function () {
        var scale = Math.min(1, 900 / Math.max(pic.width, pic.height));
        var c = document.createElement("canvas");
        c.width = pic.width * scale;
        c.height = pic.height * scale;
        var g = c.getContext("2d");
        g.fillStyle = "#fff";
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(pic, 0, 0, c.width, c.height);
        var result = c.toDataURL("image/jpeg", 0.82);
        $img.attr("src", result);
        onChange(result);
        save();
        URL.revokeObjectURL(url);
      };
      pic.onerror = function () { alert("This file could not be read. Please use a JPG or PNG photo."); };
      pic.src = url;
    });
    return $("<div class='field'>").append($("<label>").text(label), $img, $("<br>"), $file);
  }

  function build() {
    $form.empty();
    var $photo = $("<div class='card'><h2>Photos</h2></div>").appendTo($form);
    photoInput("Upload your photograph", data.photo, function (v) { data.photo = v; }).appendTo($photo);
    $.each([["aboutPhoto", "Photo for the About Me section"], ["gallery1", "Gallery photo 1"], ["gallery2", "Gallery photo 2"], ["gallery3", "Gallery photo 3"]], function (i, p) {
      photoInput(p[1], data[p[0]], function (v) { data[p[0]] = v; }).appendTo($photo);
    });

    $.each(groups, function (title, fields) {
      var $card = $("<div class='card'>").append($("<h2>").text(title)).appendTo($form);
      $.each(fields, function (i, f) {
        input(f[1], data[f[0]], f[2], function (v) { data[f[0]] = v; }).appendTo($card);
      });
    });

    $.each(sections, function (key, s) {
      var $card = $("<div class='card'>").append($("<h2>").text(s[0])).appendTo($form);
      $.each(data[key], function (index, item) {
        var $item = $("<div class='item'>").appendTo($card);
        $item.append(
          input(s[1], item.title, false, function (v) { item.title = v; }),
          input(s[2], item.meta, false, function (v) { item.meta = v; }),
          input(s[3], item.text, true, function (v) { item.text = v; })
        );
        if (key === "projects") photoInput("Project photo / screenshot", item.photo, function (v) { item.photo = v; }).appendTo($item);
        $("<button type='button' class='btn ghost small'>Remove</button>")
          .on("click", function () { data[key].splice(index, 1); save(); build(); })
          .appendTo($item);
      });
      $("<button type='button' class='btn small'>+ Add</button>")
        .on("click", function () { data[key].push({ title: "", meta: "", text: "", photo: "" }); save(); build(); })
        .appendTo($card);
    });
  }

  $("#download").on("click", function () {
    save();
    var text = "window.SITE_DATA = " + JSON.stringify(data, null, 2) + ";\n";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  $("#import").on("change", function () {
    var file = this.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var t = reader.result;
        var loaded = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
        if (!loaded.projects) throw new Error();
        data = loaded;
        save();
        build();
      } catch (e) { alert("That is not a valid data.js file."); }
    };
    reader.readAsText(file);
  });

  $("#discard").on("click", function () {
    if (!confirm("Delete the draft and go back to the published data.js?")) return;
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    location.reload();
  });

  build();
});
