chrome.action.onClicked.addListener(async tab => {
	if (!tab.id) return

	if (!tab.url?.startsWith("https://www.chess.com")) {
		await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			func: () => alert("Open a chess.com game first."),
		})
		return
	}

	try {
		await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			files: ["app.js"],
		})
	} catch (error) {
		console.error("Failed to run chess-cheat:", error)
	}
})
