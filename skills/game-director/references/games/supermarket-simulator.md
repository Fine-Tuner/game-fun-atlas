# Supermarket Simulator (슈퍼마켓 시뮬레이터)
2024 · Nokta Games · job-sim, management-sim, first-person · [코지·생활·직업 시뮬](cozy-sim.md)
**고유 훅:** It makes the most mundane retail actions, such as scanning a barcode, typing a card amount or counting out cash change, into hands-on first-person minigames, then gives you a business to grow around them.
A first-person corner-shop sim where you physically do every job (order stock, open boxes, shelve items, scan, count change), then slowly automate it with staff and expansions; mundane tasks feel tactile and a store visibly grows.

**대상:** Broad Steam audience including casual and younger players; viewers of Twitch and YouTube let's plays; players who like routine, tidiness and watching numbers go up.

**첫 5~10분:** You start in an empty small shop with a computer. You order a few boxes of one product, carry them in, open them and place items one by one, set a price, flip the sign to Open, and within minutes the first customer arrives at the till. Scanning items and handing back change makes the first sale feel earned, and the end-of-day summary shows profit.

**코어 루프:** Open the store; customers arrive and take items from shelves → Run the checkout by scanning items, then for cash count change from the drawer or for card type the amount on the terminal → Watch shelves empty; order stock on the in-store computer, carry delivered boxes in and shelve them by hand → Set prices against a moving market price, balancing profit and customer complaints → Close the store; review the day's earnings and gain store XP → Buy product licenses, shelves and store expansions; hire cashiers and restockers to automate tasks → Customise the interior and handle later systems such as shoplifters, cleaning and online orders

**재미 요소**
- **[몰입·휴식] First-person physical tasks with no fail pressure. Each item is placed individually on shelves, and every sale is scanned and paid by hand.**  
  Simple, repetitive, readable actions are almost meditative. Players feel productive with no ambiguity about what to do, and the real-world familiarity means zero learning cost.  
  패턴: [바로 보이는 정리·변화의 쾌감](../patterns/satisfying-visible-cleanup.md), [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- **[도전] Cash payments require counting out exact change from bills and coins; card payments require typing the right amount; mistakes lose money.**  
  A tiny skill test inside routine work keeps attention up and gives micro-mastery. Speed becomes a personal goal as queues grow. _(가설)_  
  패턴: [반복 속 작은 실력 테스트](../patterns/micro-skill-inside-routine.md)
- **[판타지] Profits buy product licenses (new categories), more shelves and fridges, store expansions and decor; staff can be hired to take over checkout and restocking.**  
  The player first does every job, then pays to delegate it, so automation feels earned and the store's visible growth reflects the player's effort. This is the small-business-owner fantasy in a clear before-and-after.  
  패턴: [손으로 하다 자동화로](../patterns/earned-automation.md)
- **[도전] A real-time market where buy prices fluctuate, so players buy when prices dip and set sale prices that balance satisfaction and profit.**  
  A light optimisation layer gives min-maxers something to chew on and makes each restocking trip a small decision.  
  패턴: [장난감 같은 경제 시뮬](../patterns/toy-economics.md)
- **[교류] Streamable comedy from customers and shoplifters, plus a later co-op mode for up to 4 players sharing stocking, checkout, deliveries and pricing.**  
  Instantly understandable situations are funny to watch, so streamers drove discovery (over 4.2 million Twitch hours watched early on). Co-op turns the job into a shared shift with natural role splitting.  
  패턴: [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [친구끼리 나누는 역할](../patterns/friend-squad-roles.md)

**수익 모델:** Low-price premium ($12.99) on PC with an Early Access discount; mobile versions in the genre are ad-monetised.

**성과**
- Peaked at 38,056 concurrent players on Steam in March 2024, above every PlayWay job sim
- Over 65,000 Very Positive reviews during Early Access; 1.0 released June 2025
- Reported to have passed 3 million sales during Early Access; SteamSpy estimates 2-5 million owners

**따라 하면 안 되는 점**
- Becomes grindy and repetitive in the mid game; manual restocking is tedious before staff are affordable.
- Customer AI and pathing are clumsy, and checkout queues can feel unfair.
- Thin long-term goals; once the store is maxed there is little left.
- Spawned many low-quality clones, which dilutes the format.

**교훈**
- Familiar real-world tasks need no tutorial; making them tactile turns them into play.
- Let the player do every job by hand before offering automation, so delegation feels like a reward.
- Hide a tiny skill test (counting change) inside a routine to keep attention up.
- A readable, funny-to-watch premise at a low price spreads through streamers.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/supermarket-simulator.yaml</sub>
