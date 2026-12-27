/* =====================================
   SANDHIYA S - PORTFOLIO JAVASCRIPT
===================================== */

// Automatically update the copyright year

document.addEventListener("DOMContentLoaded", function () {

  var yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Add your actual LinkedIn and GitHub URLs here.
  // Leave a value empty until you have the correct URL.

  var PROFILE_LINKS = {
    linkedin: "",
    github: ""
  };

  var profileElements = document.querySelectorAll(".profile-link");

  profileElements.forEach(function (link) {
    var profileName = link.getAttribute("data-profile");
    var profileUrl = PROFILE_LINKS[profileName];

    if (profileUrl && profileUrl.trim() !== "") {
      link.href = profileUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });

});