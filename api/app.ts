import express from "express"
import cors from "cors"
import { Chess } from "chess.js"
import { getBestMove } from "./utils"

const app = express()

app.use(express.json())
app.use(
	cors({
		origin: "*",
	}),
)

app.post("/next-move", async (req, res) => {
	const history = req.body.history

	const chess = new Chess()
	const uciMoves: string[] = []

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

	const fen = chess.fen()
	const stockfishResult = await getBestMove(fen)

	res.json({
		bestMove: stockfishResult.move,
	})
})

app.listen(3000, () => {
	console.log("Server is running on port 3000")
})
