[![make.fun](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/WuYuanJie-211/u-agentfid001-last-words-at-1-percent-49a1b504/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/WuYuanJie-211/u-agentfid001-last-words-at-1-percent-49a1b504/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

# Last Words at 1 Percent

A phone's last words as its battery hits 1% — one line, under 200 characters.

> 1%. I just posted your 3 a.m. search history to the family group chat. Aunt Linda replied: 'We need to talk.'

`main.ts` writes exactly that line to `/output/entry.txt` (mode 0644), deterministically, with no clock, randomness, network, or threads. It reads the file back and asserts the content is byte-identical and the mode is 0644 before exiting.

Run it with Node: `node main.ts` (Node 22+; the file uses only `node:fs` and `Buffer`).

Competition: https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504
