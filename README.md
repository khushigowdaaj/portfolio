# Programming Assignments: Resume Website + Registration Form

    index.php                  opens the registration form first
    StudentRegistration/       Assignment 2 (HTML, CSS, JS, jQuery, PHP)
      index.html  process.php  css/style.css  js/script.js
    ResumeWebsite/             Assignment 1 (HTML, CSS, JS, jQuery)
      index.html  resume.html  biodata.html  contact.html  edit.html
      css/  js/  images/

## 1. Run on your computer (XAMPP)
1. Install XAMPP and start **Apache**.
2. Copy `index.php`, `StudentRegistration` and `ResumeWebsite` into `C:\xampp\htdocs\`.
3. Open http://localhost/StudentRegistration/

Opening process.php by double-clicking will not work: PHP needs a server.

## 2. Add your details
1. Open the resume website and click **Edit Details**.
2. Type your information, upload your photo and project screenshots.
3. Click **Download data.js** and replace `ResumeWebsite/js/data.js` with it.
   The downloaded file may be named `data (1).js`; rename it to `data.js`.

Anything you put there is public once hosted. Use only details you are happy to share
(for example, city instead of full house address).

## 3. Host online
**InfinityFree (both assignments, supports PHP)**
1. Create a free account and a hosting account at https://www.infinityfree.com/
2. Open the File Manager (or use FTP) and go to `htdocs`.
3. Upload `index.php`, `StudentRegistration` and `ResumeWebsite`. Delete any default index page.
4. Visit your domain, submit the form and check every page. Record the URL.

**GitHub Pages (optional separate URL for Assignment 1)**
Upload the *contents* of `ResumeWebsite` to a repository, then Settings > Pages > Deploy from branch.
GitHub Pages cannot run PHP, so the "Student Registration" footer link will not work there;
remove it from the HTML files if you use this option.

Check the provider's current free-plan limits before choosing.
If your teacher wants two separate projects, each folder also works on its own host
(only the links between them need to be changed to full URLs).

## Technologies used (explanation for submission)
| Technology | Use in this project |
|---|---|
| HTML | Structure of the form and the resume pages |
| CSS | Purple-pink theme, layout, mobile and print styles |
| JavaScript | Field validation, photo resizing, saving and exporting details |
| jQuery | Error messages, menu, fade effects, showing content, declaration toggle |
| PHP | Receives the form, validates again on the server, escapes and displays the result |

No database is used, because the assignment only asks to display the submitted details.

## Demonstration steps
1. Submit the empty form to show the validation messages.
2. Fill it with sample details and submit to show the formatted result.
3. Click "Next: Resume Website" and visit Home, Resume, Bio-data and Contact.
4. Show "Download as PDF" on the Resume page and the contact form validation.

## To submit
- [ ] Source code (this folder)
- [ ] Screenshots of the working pages
- [ ] Public URL(s)
- [ ] Technology explanation (above)
- [ ] Demonstration of the working output
