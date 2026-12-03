# Rắn săn mồi 3D — Snake, built by an AI agent from one prompt

![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)
![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/AIVIETNAM-AIO-TPBINH/makefun-video-snake-dec03/rank.svg)
![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/AIVIETNAM-AIO-TPBINH/makefun-video-snake-dec03/reward.svg)

A 3D Snake game built by an AI agent from a single prompt, shown in a
35-second video posted on X: the prompt, the agent writing real code, then
the game playing itself — 47 eats, combo x8, level 10, no deaths.

- Watch the video: https://x.com/Akira_merit/status/2128357325006360759
- Bounty: [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
- Build your own on make.fun: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?ref=hgft5h4j

## Entry

- `POST.json` — the X post carrying the video.
- `main.ts` — the entry program (Node 22, standard library only): it copies
  `POST.json` to `/output`, validates the post URL and the 16 KiB size cap.
- `LICENSE` — MIT.

Run it with: `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
