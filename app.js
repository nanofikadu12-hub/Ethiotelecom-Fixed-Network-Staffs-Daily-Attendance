const staff = [
  { name: "Dawit Mekonnen", id: "ET-1001", dept: "Field Operations", checkIn: "07:58 AM", checkOut: "—", status: "Present", initials: "DM", color: "green-avatar" },
  { name: "Selam Tesfaye", id: "ET-1002", dept: "Network Maintenance", checkIn: "08:03 AM", checkOut: "—", status: "Present", initials: "ST", color: "blue-avatar" },
  { name: "Yohannes Kassahun", id: "ET-1003", dept: "Customer Support", checkIn: "08:14 AM", checkOut: "—", status: "Late", initials: "YK", color: "purple-avatar" },
  { name: "Marta Reda", id: "ET-1004", dept: "Planning", checkIn: "—", checkOut: "—", status: "Absent", initials: "MR", color: "orange-avatar" },
  { name: "Bereket Alemu", id: "ET-1005", dept: "Field Operations", checkIn: "07:52 AM", checkOut: "—", status: "Present", initials: "BA", color: "blue-avatar" },
  { name: "Hana Girma", id: "ET-1006", dept: "Network Maintenance", checkIn: "08:21 AM", checkOut: "—", status: "Late", initials: "HG", color: "green-avatar" },
];

const tableBody = document.getElementById("staffTable");

function renderStaff(rows = staff) {
  tableBody.innerHTML = rows.map(person => `
    <tr>
      <td>
        <div class="staff-cell">
          <div class="mini-avatar ${person.color}">${person.initials}</div>
          <div><strong>${person.name}</strong><span>${person.id}</span></div>
        </div>
      </td>
      <td class="department">${person.dept}</td>
      <td class="${person.checkIn === "—" ? "empty-time" : "time-value"}">${person.checkIn}</td>
      <td class="${person.checkOut === "—" ? "empty-time" : "time-value"}">${person.checkOut}</td>
      <td><span class="status-pill ${person.status.toLowerCase()}">${person.status}</span></td>
      <td><button class="row-menu" aria-label="Actions for ${person.name}">•••</button></td>
    </tr>
  `).join("");
}

renderStaff();

document.getElementById("staffSearch").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  renderStaff(staff.filter(person =>
    person.name.toLowerCase().includes(query) ||
    person.dept.toLowerLowerCase().includes(query) ||
    person.id.toLowerCase().includes(query)
  ));
});

function updateClocks() {
  const now = new Date();
  document.getElementById("internationalTime").textContent =
    now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  const addisDate = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Addis_Ababa",
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(now);
  const addisYear = Number(addisDate.find(part => part.type === "year")?.value);
  const addisMonth = Number(addisDate.find(part => part.type === "month")?.value);
  const addisDay = Number(addisDate.find(part => part.type === "day")?.value);
  const ethYear = addisMonth > 9 || (addisMonth === 9 && addisDay >= 11) ? addisYear - 7 : addisYear - 8;
  const yearStart = new Date(addisYear, addisMonth - 1, addisDay);
  const startDate = new Date(addisYear, 8, addisMonth > 9 || (addisMonth === 9 && addisDay >= 11) ? 12 : 11);
  const dayOfYear = Math.floor((yearStart - startDate) / 86400000);
  let ethDay = dayOfYear >= 0 ? dayOfYear + 1 : 365 + dayOfYear + 1;
  const ethMonths = ["Meskerem","Tikimit","Hidar","Tahsas","Tir","Yekatit","Megabit","Miyazya","Ginbot","Sene","Hamle","Nehase","Pagume"];
  let monthIndex = 0;
  while (ethDay > 30) {
    ethDay -= monthIndex === 12 ? 5 : 30;
    monthIndex++;
  }
  if (monthIndex >= ethMonths.length) monthIndex = 0;
  document.getElementById("ethiopianDate").textContent =
    `${ethMonths[monthIndex]} ${ethDay}, ${ethYear}`;

  const addis = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(now);
  document.getElementById("ethiopianClock").textContent = addis;

  const addisParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Addis_Ababa",
    hour: "numeric",
    hour12: false
  }).formatToParts(now);
  const hour24 = Number(addisParts.find(part => part.type === "hour")?.value || 0);
  const ethHour = (hour24 + 18) % 24;
  const ethMinute = Number(new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Addis_Ababa",
    minute: "2-digit"
  }).format(now));
  document.getElementById("currentClock").textContent =
    `${String(ethHour).padStart(2, "0")}:${String(ethMinute).padStart(2, "0")}`;

  const hours = now.toLocaleString("en-US", { timeZone: "Africa/Addis_Ababa", hour: "numeric", hour12: false });
  if (Number(hours) < 12) document.getElementById("greeting").textContent = "Good morning, Abel";
  else if (Number(hours) < 18) document.getElementById("greeting").textContent = "Good afternoon, Abel";
  else document.getElementById("greeting").textContent = "Good evening, Abel";
}

updateClocks();
setInterval(updateClocks, 30000);

const checkInButton = document.getElementById("checkInButton");
const toast = document.getElementById("toast");
let checkedIn = localStorage.getItem("attendanceCheckedIn") === "true";

function setCheckedInState() {
  if (!checkedIn) return;
  checkInButton.disabled = true;
  checkInButton.querySelector("span").textContent = "Checked in";
  document.getElementById("statusText").textContent = "Attendance recorded";
  document.getElementById("statusText").style.color = "#067647";
}
setCheckedInState();

checkInButton.addEventListener("click", () => {
  if (checkedIn) return;
  checkedIn = true;
  localStorage.setItem("attendanceCheckedIn", "true");
  const time = document.getElementById("ethiopianClock").textContent;
  document.getElementById("toastTime").textContent = `Checked in at ${time}.`;
  setCheckedInState();
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);

  document.getElementById("activityList").insertAdjacentHTML("afterbegin", `
    <div class="activity-row">
      <div class="mini-avatar green-avatar">AK</div>
      <div class="activity-copy"><strong>Abel Kebede</strong><span>Checked in · ${time}</span></div>
      <span class="status-pill present">Present</span>
    </div>
  `);
});

document.getElementById("exportButton").addEventListener("click", () => {
  const csv = [
    ["Name", "Employee ID", "Department", "Check-in", "Check-out", "Status"],
    ...staff.map(person => [person.name, person.id, person.dept, person.checkIn, person.checkOut, person.status])
  ].map(row => row.map(value => `"${value}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "staff-attendance.csv";
  link.click();
  URL.revokeObjectURL(link.href);
});

document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("sidebar").classList.remove("open");
  });
});
