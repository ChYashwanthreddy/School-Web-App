function showAdmissionStatus() {
  const list = [
    "✅ Admissions Open - Apply Now",
    "⏳ Limited Seats Available",
    "📌 Admissions Closing Soon",
    "🎉 Scholarships Available for Top Students"
  ];

  const randomMessage = list[Math.floor(Math.random() * list.length)];
  document.getElementById("result").innerHTML = randomMessage;
}

function showNotice() {
  const today = new Date();
  const notice =
    "📢 Notice (" +
    today.toDateString() +
    "): Parent-Teacher Meeting will be held this Saturday at 10 AM.";

  document.getElementById("noticeText").innerHTML = notice;
}

