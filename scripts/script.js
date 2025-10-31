function convertSecondsToHoursMinutes(seconds) {
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  const minutes = Math.floor(seconds / 60);
  seconds %= 60;
  return `${hours || 0} hours and ${minutes || 0} minutes ${
    seconds || 0
  } seconds`;
}
function convertToSeconds(timeString) {
  let [hours, minutes] = timeString.split(" ");
  hours = parseInt(hours.replace("h", ""), 10);
  minutes = parseInt(minutes.replace("m", ""), 10);
  const totalSeconds = hours * 60 * 60 + minutes * 60;

  return totalSeconds;
}
let timeToDisplay;
function getEffectiveTime() {
  const modalContent = document.getElementsByClassName("punch");
  const effectiveTarget = document.getElementsByClassName("anchor-cell");
  const lastInTime =
    modalContent.length > 1
      ? modalContent[modalContent.length - 2].innerHTML
      : "";
  const effectiveTime =
    effectiveTarget.length > 1 ? effectiveTarget[2].innerHTML : "";

  const givenTime = lastInTime.trim();
  const [time, modifier] = givenTime.split(" ");

  let [hours, minutes, seconds] = time.split(":");

  if (hours === "12") {
    hours = "00";
  }
  if (modifier?.toLowerCase() === "pm") {
    hours = parseInt(hours, 10) + 12;
  }
  const givenDate = new Date();
  givenDate.setHours(hours, minutes, seconds, 0);

  const currentDate = new Date();
  let difference = currentDate - givenDate;

  const diffHours = Math.floor(difference / 1000 / 60 / 60);
  difference -= diffHours * 1000 * 60 * 60;
  const diffMinutes = Math.floor(difference / 1000 / 60);
  difference -= diffMinutes * 1000 * 60;
  const diffSeconds = Math.floor(difference / 1000);

  const differenceTillNow =
    diffHours * 60 * 60 + diffMinutes * 60 + diffSeconds;

  const effectiveTillNow = convertToSeconds(effectiveTime);
  return convertSecondsToHoursMinutes(differenceTillNow + effectiveTillNow);
}
const modal = document.getElementsByClassName(
  "pt-dropdown-icon ng-star-inserted"
)[2];

if (modal) {
  modal.click();
}

function printTime(time) {
  document
    .getElementsByClassName("basic-data")[0]
    .insertAdjacentHTML(
      "afterend",
      `<div id='effective-ce-time'>⏱️ your effective time is ${time}</div>`
    );
}
const printTimeInterval = setInterval(() => {
  timeToDisplay = modal && getEffectiveTime();
  const printedTime = document.getElementById("effective-ce-time");
  if (!printedTime) {
    printTime(timeToDisplay);
  } else {
    printedTime.parentNode.removeChild(printedTime);
    printTime(timeToDisplay);
  }
}, 1000);
