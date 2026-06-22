async function getNextMove(history) {
	const response = await fetch("http://localhost:3000/next-move", {
		method: "POST",
		body: JSON.stringify({ history }),
		headers: {
			"Content-Type": "application/json",
		},
	})

	const data = await response.json()
	return data.bestMove
}

function getMoveHistory() {
	const container =
		document.querySelector(
			"#scroll-container > wc-simple-move-list > div",
		) ||
		document.querySelector(
			"#live-game-tab-scroll-container > wc-mode-swap-move-list > wc-simple-move-list > div",
		)

	if (!container) {
		alert("Move list not found. Open a game or analysis board.")
		throw new Error("Move list not found")
	}

	const history = Array.from(container.children).map(div => ({
		white:
			(div.children[0].querySelector("span > span")?.dataset?.figurine ||
				"") + div.children[0].textContent.trim(),
		black:
			(div.children[1].querySelector("span > span")?.dataset?.figurine ||
				"") + div.children[1].textContent.trim(),
	}))

	return history
}

;(async () => {
	console.info("Started cheating")

	while (true) {
		const currentMoveHistory = getMoveHistory()

		const nextMove = await getNextMove(currentMoveHistory)
		const newPathname = `${window.location.pathname}#${nextMove}`

		window.history.replaceState({}, "", newPathname)
		await new Promise(resolve => setTimeout(resolve, 2e3))
	}
})()
