(function ($) {
  "use strict";
  $(".sakura-falling").sakura();
})(jQuery);

// Countdown timer (optional display if used)
var countDownDate = new Date("November 08, 2025 03:25:00").getTime();
var x = setInterval(function () {
  var now = new Date().getTime();
  var distance = countDownDate - now;

  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  var timeEl = document.getElementById("time");
  if (timeEl) {
    timeEl.innerHTML = `
      <div class='time'>
        <p class="dance-med">${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds</p>
      </div>`;
  }

  if (distance < 0) {
    clearInterval(x);
    if (timeEl) timeEl.innerHTML = "THANK YOU FOR JOINING US!";
  }
}, 1000);

let viewCount = localStorage.getItem('page_view_count');

    if (viewCount === null) {
      viewCount = 0;
    }

    // Increment the count
    viewCount++;

    // Save it back
    localStorage.setItem('page_view_count', viewCount);

    // Display it
    // document.getElementById('viewCount').textContent = viewCount;
    console.log("Page view count: " + viewCount);