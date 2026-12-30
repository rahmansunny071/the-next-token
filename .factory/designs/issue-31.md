# Script: Memory in small blocks (#31)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 6 "Paged attention, fragmentation and prefix caching". The last column gives the lines in that file.
Story: `#paging`, in "Inference", after "Someone else’s long prompt".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Reserved, and never used** | | 852 to 858 |
| 1 | A request's cache grows by one token at every step. Nobody knows in advance how long the answer will be. | opens with the picture `pg-reserve`, grow |  |
| 2 | The simple way is to reserve room for the longest answer: 8,192 tokens, in one piece. | book |  |
| 3 | This request stopped at 300. The rest of its room was never used: 96%. | stop |  |
| 4 | That waste is called internal fragmentation. | name |  |
| 5 | *Math:* To see the share of wasted room, press Show the math. | door: waste |  |
| | **2. Free, and in the wrong places** | | 852 to 858 |
| 6 | Requests come and go, and leave gaps. Here, ten gaps of 1 gigabyte are free. | opens with the picture `pg-gaps`, holes |  |
| 7 | *Guess:* A new request needs one piece of 2.7 gigabytes. Does it fit? | fit |  |
| 8 | No. No single gap is large enough. That is external fragmentation. | no |  |
| | **3. Blocks** | | 859 to 864 |
| 9 | The operating system of a computer has an answer to this, and PagedAttention uses it. Divide the memory into small blocks, of 16 tokens each. | opens with the picture `pg-blocks`, cut |  |
| 10 | A request gets a block only when it needs one, and any free block will do. | take |  |
| 11 | A block table records which blocks belong to the request, and in what order. | table |  |
| 12 | The request of 300 tokens takes 19 blocks, and wastes 4 places. Before, it wasted 7,892. | waste |  |
| 13 | So the same memory holds several times as many requests. A larger batch means more throughput. | more |  |
| 14 | *Math:* To see the blocks counted, press Show the math. | door: blocks |  |
| | **4. The same beginning** | | 901 to 906 |
| 15 | Many requests begin with the same tokens: a long system prompt, or a shared document. | opens with the picture `pg-prefix`, two |  |
| 16 | The keys and values of that beginning are the same too, because a token looks only at what came before it. | never |  |
| 17 | So both block tables can point to the same blocks. Each request gets blocks of its own only from where they differ. This is prefix caching. | point |  |
| 18 | With 4,000 shared tokens and 50 new ones, only the 50 are prefilled. | skip |  |
| | **5. One word at the start** | | 907 to 927 |
| 19 | The server compares the new prompt block by block, from the start. The first difference ends the match. | opens with the picture `pg-start`, match |  |
| 20 | *Guess:* Someone writes today's date at the very start of the prompt. How much can be reused? | date |  |
| 21 | Nothing. Every later token has looked at the date. | none |  |
| 22 | So what varies between requests goes at the end of the prompt. | end |  |
| 23 | *Say aloud:* Why does paging raise throughput, though no step becomes faster? *Answer:* The memory that is no longer wasted holds more requests, so the batch is larger. | recap |  |
| 24 | *What this leaves open:* Blocks are given out only when they are needed. What if all of them are taken? | open |  |
| 25 | *Math:* To see how a match is found, press Show the math. | door: hash |  |
| | **6. Give out the blocks yourself** | | 850 to 927 |
| 26 | *Math:* The math of this story is under Show the math. | opens with the picture `pg-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The memory and lengths of the last picture are made small enough to draw, and its caption says so.
