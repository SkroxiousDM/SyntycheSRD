#import "common.typ": *
#import "adversaries-common.typ": statblock

// The first picture fills the page under §7.15. The second has a page to itself.
// ART: A war-band leader signalling from a ridge as raiders pour into the valley below.
#art-fill(min: 6cm, file: "20-adversaries-part_3.jpg")[A war-band leader signalling from a ridge as raiders pour into the valley below.]
#pagebreak(weak: true)
// ART: Raiders on horseback charging through smoke toward a palisade.
#art-fill(min: 6cm, file: "21-adversaries-part_3.jpg")[Raiders on horseback charging through smoke toward a palisade.]
#pagebreak() 
== 8. Templates <adv-templates>
#columns(2, gutter: 2mm)[
Eight generic cards, including the named Hired Gun reserve card. Reskin freely. Ratings follow the Rank table.

#statblock("RAIDER BAND", "Human · Minion group (4 Bodies) · Shooter", "3")[
Strong in: Fight 6 · Poor in: Argument 2 · Bodies 4 · Armour 0 \
Attack +2 · Defend +1 · Feint −1 · Maneuver +1 · Other +1 \
Harm: wounded (carbines) \
Power: plenty of bullets, know the ground · Weakness: break and run \
Kind: Morale. Role: Dead Aim. \
Group trait: Volley (2): area Attack. \
Tell: hats come off as rifles shoulder. \
Wants: the strongbox, no heroics.
]

#statblock("HOUND PACK", "Beast · Minion group (5 Bodies) · Skirmisher", "3")[
Strong in: Chase 6 · Poor in: Battle 2 · Bodies 5 · Armour 0 \
Attack +1 · Defend +1 · Feint — · Maneuver +2 · Other +1 (Notice +2) \
Harm: wounded (bites) \
Power: noses for blood, run as a pack · Weakness: fears fire \
Kind: no Feint, Morale (scatter if the handler falls). Role: Hit and Run. \
Group trait: Pack Tactics (0). \
Tell: the circling tightens. \
Wants: drive the prey toward the den.
]

#statblock("KNIFE IN THE DARK", "Human · Minor · Trickster", "3")[
Strong in: Infiltration 6 · Poor in: Fight 2 · Shrugs 0 · Armour 0 \
Attack +1 · Defend −1 · Feint +2 · Maneuver +1 · Other +1 (Stealth +2) \
Harm: wounded (paired knives) \
Power: one with the shadows, a knife for every hand · Weakness: the oath before my life \
Kind: Morale. Role: Ambush. \
Specials: Dirty Trick (1). \
Tell: the nearest lamp gutters. \
Wants: no witnesses.
]

#statblock("BOUNTY VETERAN", "Human · Established · Brute", "5")[
Strong in: Fight 10 · Poor in: Negotiation 3 · Shrugs 1 · Armour 1 (oilskin and mail) \
Attack +4 · Defend +2 · Feint +0 · Maneuver +2 · Other +2 \
Harm: wounded (silver-and-wood shotgun), +1 tier from Heavy Hitter outside conflicts \
Power: silver-and-wood shot, twenty years of hunts, a veteran hunter's reputation · Weakness: greedy for the bounty \
Kind: Morale; can be bargained with. Role: Heavy Hitter. \
Specials: Last Stand (2), Call for Help (1 per Hired Gun; two named reserve copies; @adv-caller-specific-reserve-packages). \
Tell: he thumbs back both hammers. \
Wants: the bounty, and the credit.
]

#statblock("HIRED GUN", "Human · Minor · Shooter", "3")[
Strong in: Fight 6 · Poor in: Negotiation 2 · Shrugs 0 · Armour 0 \
Attack +2 · Defend +1 · Feint −1 · Maneuver +1 · Other +1 \
Harm: wounded (carbine) \
Power: steady aim, reliable carbine · Weakness: not paid to die \
Kind: Morale; can be bargained with. Role: Dead Aim. \
Specials: Volley (2): before rolling its assigned Attack, make it an area Attack under the common area rule. \
Tell: they plant their feet and bring the carbine to their shoulder. \
Wants: collect their pay and leave alive.
]
// PLAYTEST: Veteran reserve has two identical copies; track uses separately.
// Dead Aim grants one free die on each copy's first Attack each scene, within the cap.
// Volley grants no extra action or automatic status and no automatic ally exclusion.
// Resolve ordinary area loss once, +1 per additional opposing participant affected;
// apply common group counting and injury-trade limits.

#statblock("HEDGE ADEPT", "Human · Established · Controller", "5")[
Strong in: Spirit Duel 10 · Poor in: Fight 3 · Shrugs 1 · Armour 0 \
Attack +0 · Defend +2 · Feint +2 · Maneuver +4 · Other +2 (Lore +4) \
Harm: wounded or shaken (rite) \
Power: binding rites, a ledger of debts, hands that never shake · Weakness: proud beyond reason \
Kind: Morale. Role: Shape the Ground. \
Specials: Dirty Trick (1), Covering Move (1). \
Tell: he straightens his cuffs. \
Wants: finish the rite before dawn.
]

#statblock("GATE WARDEN", "Guardian · Established · Bulwark", "5")[
Strong in: Infiltration 10 · Poor in: Hack / Netwar 3 · Shrugs 1 · Armour 1 \
Attack +2 · Defend +4 · Feint +0 · Maneuver +2 · Other +2 (Tech +4) \
Harm: wounded (shock-baton) \
Power: old-world steel, knows every corridor, obeys the bloodline · Weakness: answers to the old codes \
Kind: Unfeeling, Protocol, Machine. Role: Interpose. \
Specials: Self-Repair (1), Lockdown (2). \
Tell: "Please remain where you are." \
Wants: guests kept safe, intruders out.
]
  
#statblock("THE IRON MARSHAL", "Human · Great · Leader · Boss", "8")[
Strong in: Battle 16, Fight 16 · Poor in: Argument 4 · Shrugs 2 · Armour 1 (house mail) \
Attack +3 · Defend +6 · Feint +1 · Maneuver +3 · Other +3 \
Harm: wounded (old-world sabre) \
Power: remembers the founding, a hundred sworn swords, the house is armed, never loses a flank · Weakness: proud beyond reason, believes the old stories \
Kind: Morale. Role: Command. \
Specials: Call for Help (1 per House Guard Band; two named reserve copies; @adv-caller-specific-reserve-packages), Covering Move (1), Last Stand (2). \
Tell: she sets down her glass. \
Wants: the intruders alive, kneeling and useful.
]
]
  
#pagebreak()

#include "chapter-adversaries-part-4.typ"

