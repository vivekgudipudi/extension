chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setBadgeText({
    text: "OFF",
  });
});
chrome.action.onClicked.addListener(async (tab) => {
  const hrmsPageURL = "https://apps.pal.tech/hrms/me/attendance";
  if (tab.url.startsWith(hrmsPageURL)) {
    const prevState = await chrome.action.getBadgeText({ tabId: tab.id });
    const nextState = prevState === "ON" ? "OFF" : "ON";

    await chrome.action.setBadgeText({
      tabId: tab.id,
      text: nextState,
    });
    if (nextState === "ON") {
      await chrome.scripting
        .executeScript({
          target: { tabId: tab.id },
          files: ["scripts/script.js"],
        })
        .then(() => console.log("script injected"))
        .catch((error) => console.error("Error injecting script:", error));
    } else {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["scripts/remove-script.js"],
      });
    }
  }
});
