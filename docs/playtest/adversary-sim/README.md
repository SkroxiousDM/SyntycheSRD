# Adversary rules simulation

Every number here is **PLAYTEST**. This is a simplified model with fixed player and GM behaviour. It points to things to test at the table and isn't a finding about play.

Part of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). Run on 2026-12-27.

## Run it

Python 3, no extra packages. Run from this folder.

```sh
python3 adversary_sim.py 20000   # writes results.json; the number is fights per setup per seed
python3 report.py                # summary tables
python3 ablate.py                # tactics comparison
```

The seeds are 11 and 29. The same Python version and script give the same results. `results.json` isn't committed.

## Model

**Rules followed:** three-volley scripts, rotation, action interactions, Power, injury trades, adversary setup and ratings, named reserves, Last Stand, and boss shares, Cornered and Desperate. The GM starts with 2 Woe per player, plus 2 when the foes start 3–5 higher than the party expects, or 4 at 6 or more.

**Player characters**

- Every fight is a Fight. Superiority is 0.
- The leader has Attack +4 and Edge 2. Others have Attack +3. Everyone has Defend +2, Feint +1 and Maneuver +2.
- One relevant tag on each action.
- Two Effort dice each per fight, spent on Attacks. No Weal, Help, Resistance or special abilities.
- A character takes an injury trade when a hit is 3 or more, or would end the fight. The injury's penalty applies to all their later rolls.

**Player styles**

| Choice | Direct | Clever |
|---|---|---|
| Attack | 75% | 55% |
| Defend | 25% | 20% |
| Maneuver | 0% | 25% |

At full Disposition, a Defend becomes an Attack. Clever players Disarm an asset tag when they have 3 Power, and otherwise buy Gain Position or Impede. They spend 1 Power on their first success to Discover a weakness, and every later Attack exploits it.

**GM**

- Attack 60%, Defend 20%, Feint 10%, Maneuver 10%.
- Woe goes only to Specials, as soon as they're useful.
- Volleys reach two characters. The party has spotted any ambusher.
- A Disarmed foe loses one tag's Power.

**Test Paramount.** This card exists only in the script and isn't a rulebook adversary: Grit 12, Shrugs 3, strong in Battle (so a Fight counts 12), Attack +8, Defend +4, Feint +2, Maneuver +4, two relevant power tags, with Heavy Hitter, Volley, Covering Move and Last Stand.

**Line-ups.** At 3, 4, 5 and 6 players, foes start 3 lower, even, or 2, 4 or 6 higher than the party expects. The script picks the line-ups with the fewest and the most foes that hit each number. Some of these are equal in size or identical. The Iron Marshal and the Paramount are run separately.

## Results

20,000 fights per setup per seed. The seeds agreed within 1.3 points, and no fight stalled.

### Difficulty bands

Player win rate, Direct style, lowest to highest across party sizes and line-ups. The targets were set before the run.

| Foes' start vs expected | Target | 1 tag per foe action | 2 tags |
|---|---|---|---|
| 3 lower (Easy) | 90% or more | 97–99% | 92–97% |
| Even (Standard) | 65–85% | 86–97% | 77–91% |
| 2 higher (Standard) | 65–85% | 73–85% | 55–76% |
| 4 higher (Hard) | 35–60% | 50–73% | 37–62% |
| 6 higher (Deadly) | 30% or less | 33–62% | 24–47% |

- Deadly is well above its target.
- Larger parties do better at the same gap.
- Line-ups in the same band differ by up to 18 points.

### High Ranks

Direct style, 1 tag / 2 tags.

| Fight | Start vs expected | Players win |
|---|---|---|
| Paramount alone, 3 players | 6 higher | 9% / 5% |
| Paramount alone, 6 players | 3 higher | 22% / 12% |
| Marshal alone, 3 players | 10 higher | 27% / 18% |
| Marshal alone, 6 players | 7 higher | 65% / 42% |

The starting number doesn't count action ratings.

### Tactics

Average over 24 setups (even, 2 and 4 higher), 1 tag per foe action.

| Player style | Players win |
|---|---|
| Direct | 78% |
| Discover and exploit a weakness, no Maneuvers | 84% |
| Clever, 10% Maneuver | 80% |
| Clever, 25% Maneuver | 70% |

The model picks actions at random, so it can't time a Disarm or an Impede as players can. This doesn't show that Maneuvers are weak in play.

## Limits

- Real players read the table better than fixed percentages do.
- Without Resistance and abilities, the party is probably weaker than in play.
- A whole session's Woe is available to one fight, which favours the GM.
- Shrugs and Armour do nothing here, because they reduce statuses and these tools inflict none on foes.
- The Veteran and Marshal almost always called both reserves. Those extra foes aren't counted in the starting number.
- The Marshal's Covering Move works from the start in the main runs. The phase table locks it until Cornered. Running it locked changed results by 2 points or less.
- The effect of Cornered and Desperate on their own wasn't measured.

## Decisions taken after the run

- A foe normally adds two power tags to an action, when both fit the approach.
- Treat any Paramount as at least Deadly. Extra Woe still follows the starting total.
- The Deadly band and the Iron Marshal stay as they are, to watch at the table.
