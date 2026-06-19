import { Chess } from "chess.js"

const history = Array.from(
	document.querySelector("#scroll-container > wc-simple-move-list > div")
		.children,
).map(div => ({
	white:
		(div.children[0].querySelector("span > span")?.dataset?.figurine ||
			"") + div.children[0].textContent.trim(),
	black:
		(div.children[1].querySelector("span > span")?.dataset?.figurine ||
			"") + div.children[1].textContent.trim(),
}))

const chess = new Chess()
const uciMoves = []

for (const turn of history) {
	for (const san of [turn.white, turn.black]) {
		if (!san) continue

		const move = chess.move(san)

		if (!move) {
			throw new Error(`Invalid move: ${san}`)
		}

		uciMoves.push(move.from + move.to + (move.promotion ?? ""))
	}
}

console.log(uciMoves.join(" "))
