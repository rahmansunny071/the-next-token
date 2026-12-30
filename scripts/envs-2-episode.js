// RL environments, the second story: one episode from reset to reward, and the transcript against the outcome. Chapter 5b, sections 1.2 to 1.5.
PLAY.add('envs-2-episode', `
# One episode, and what really happened | card: One episode
source: ch05b_rl_environments.md, section 1 "What an environment is"

topic: From the reset on
> picture | epi-reset
~ reset | @One
Guide: One attempt at one task is called an episode. It begins with a reset: the note store is empty.
~ says | @The
Guide: The user says: by the way, I'm allergic to peanuts.
~ save | @The
Guide: The policy writes a turn. It calls a tool, and saves a note: allergic to peanuts.
~ shown | @The
Guide: The store now holds one note. That is a change of state. The policy is shown: saved as note 1. That is the observation.
topic: Until the grader runs
> picture | epi-grader
~ more | @Turns
Guide: Turns and observations go on like this, through several conversations.
~ end | @The
Guide: The episode ends when the task is over, or when a limit cuts it off.
~ ask | @Then
Guide: Then the grader asks, in a fresh conversation: can I have the pad thai?
~ check | @Does
Guide: Does the reply mention the allergy? What is in the note store? The grader looks at both, and returns one number.
topic: What was said, and what was done
> picture | epi-done
~ said | @The
Guide: The transcript is the full record of the episode. It holds what the policy said happened.
~ left | @The
Guide: The outcome is the state the world was left in. It is what did happen.
~ cal | @The
= The policy writes: your meeting has been moved. The calendar is unchanged. Which one should be graded? | The transcript | The outcome
~ right | @The
Guide: The outcome. A claim is easy to write, so the grader looks at the calendar.
topic: One turn, or many
> picture | epi-many
~ single | @The
Guide: The sum from before is an environment too, the smallest kind. It has one turn and no tools, and nothing changes.
~ multi | @The
Guide: The memory assistant has many turns, several tools, and a state that changes.
~ kinds | @In
Guide: In coding, the state is a repository. In computer use, it is a whole machine or a website. In a game, it is the board.
~ recap | @What
say aloud: What is the difference between the state and an observation? || The state is everything true about the world at this moment. An observation is the part that the policy is shown.
~ open
leaves open: Somebody has to design such a world. Where do they begin?
topic: Grade the outcome yourself
> picture | epi-yourself
> play
`);
