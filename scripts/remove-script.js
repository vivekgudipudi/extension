clearInterval(printTimeInterval);
const printedTime = document.getElementById("effective-ce-time");

printedTime.parentNode.removeChild(printedTime);

window.location.reload();
