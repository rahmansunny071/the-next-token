// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 10. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-3-device', `
# The clinic: on a device | card: The clinic: on a device
source: ch14_what_went_wrong.md, section 10 "On a device"

topic: Suddenly many times slower
> picture | clinic-3-device-1
~ see
Guide: Tokens per second fall by ten times or more, with nothing else changed.
check: What do you check first? | *Swap | The heat of the chip | Which memory each processor reads
~ why
Guide: The likely cause: swap. Part of the model was moved to disk, and every decode pass has to touch every weight.
~ note | check
Guide: The check: watch swap while generating.
~ note | fix
Guide: The fix: fit the whole working set in memory. Use a smaller model, fewer bits, a shorter context, or fewer streams.
see: on-device/2
topic: Fast at first, slow later
> picture | clinic-3-device-2
~ see
Guide: The first minute is fast, and a long session is slow.
check: What do you check first? | The memory of all the experts | Which memory each processor reads | *The heat of the chip
~ why
Guide: The likely cause: thermal throttling. The chip slows itself down when it gets hot.
~ note | check
Guide: The check: measure after 5 to 10 minutes of load.
see: on-device/4
topic: Only the first token is sooner
> picture | clinic-3-device-3
~ see
Guide: Turning on the neural processor improved time to first token, and not tokens per second.
check: What do you check first? | The heat of the chip | *Which memory each processor reads | Swap
~ why
Guide: This is not a bug. It added compute. Prefill wanted compute.
Guide: Plain decode wanted bandwidth, and every processor reads the same memory.
see: on-device/1
topic: It should be fast, and will not load
> picture | clinic-3-device-4
~ see
Guide: A mixture-of-experts model should be fast, and will not load.
check: What do you check first? | *The memory of all the experts | The heat of the chip | The arithmetic of the chip
~ why
Guide: The likely cause: sparsity saves bytes read per token, and saves no memory. Every stored parameter must be resident.
see: on-device/3
topic: Eight streams, three times the speed
> picture | clinic-3-device-5
~ see
Guide: Eight streams give three times the speed of one, not eight.
check: What do you check first? | Swap | The memory of all the experts | *The arithmetic of the chip
~ why
Guide: The likely cause: the chip ran out of arithmetic. Low-bit weights bring more arithmetic per byte read.
Guide: So a small chip saturates at a small batch.
see: four-questions/4
`);
