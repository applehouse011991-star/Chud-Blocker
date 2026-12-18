const BLOCKLIST_URL = "https://raw.githubusercontent.com/applehouse011991-star/Chud-Blocker/refs/heads/main/blocklist.json";

async function syncRemoteBlocklist() {
  try {
    const response = await fetch(BLOCKLIST_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    chrome.storage.local.set({
      blocklist: data.patterns || [],
      blockedUsers: data.blockedUsers || []
    });
  } catch (err) {
    console.warn("Chud Blocker background sync failed:", err);
  }
}

// Sync when extension installs/reloads and whenever a user opens X
chrome.runtime.onInstalled.addListener(syncRemoteBlocklist);
chrome.runtime.onMessage.addListener((msg) => {
  if (msg === "syncBlocklist") syncRemoteBlocklist();
});
