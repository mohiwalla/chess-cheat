export async function getBestMove(fen: string) {
	const engine = Bun.spawn(["stockfish"], {
		stdin: "pipe",
		stdout: "pipe",
		stderr: "pipe",
	})

	const encoder = new TextEncoder()
	const decoder = new TextDecoder()

	await engine.stdin.write(
		encoder.encode(
			["uci", "isready", `position fen ${fen}`, "go depth 15"].join(
				"\n",
			) + "\n",
		),
	)

	const reader = engine.stdout.getReader()

	let output = ""

	try {
		while (true) {
			const { done, value } = await reader.read()

			if (done) break

			output += decoder.decode(value, { stream: true })

			const match = output.match(
				/^bestmove\s+(\S+)(?:\s+ponder\s+(\S+))?/m,
			)

			if (match) {
				const [, move, ponder] = match

				engine.kill()

				return { move, ponder, raw: output }
			}
		}

		throw new Error("Stockfish exited without returning bestmove")
	} catch (error) {
		engine.kill()

		return {
			error: error instanceof Error ? error.message : "Unknown error",
		}
	}
}
