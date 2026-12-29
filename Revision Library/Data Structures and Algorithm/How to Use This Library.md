# How to Use This Library

[[Start Here|← Revision Library]] · [[Overall Roadmap]] · [[Topic Coverage and Outcomes]] · [[00.00 - Problem Solving|Problem Solving]] · [[00.01 - Topic Practice Map|Topic Practice Map]] · [[99.02 - Practice Quick Capture|Practice Quick Capture]]

> **Purpose:** Learn the theory in order, use your own practice evidence to choose revisions, and keep cold attempts separate from guided study.

The subject reading order is data structures, algorithms, then problem solving. If you want a weekly plan, choose [Amazon SDE II](/preprev/goals/amazon-sde-2) or [Google SDE II](/preprev/goals/google-sde-2) and open the week's readings from that guide.

## Choose a route

- **Learn:** follow the ordered theory reading path in [[Start Here]].
- **Revise:** begin with a skill you struggled with and use [[Topic Coverage and Outcomes]] to find supporting notes. Its statuses describe library material, not your skill level.
- **Cold attempt.** Choose an unseen title in the [[00.00 - Problem Solving#Cold attempt directory|cold attempt directory]]. Start with the visible contract and examples. Open the technique map after the attempt.
- **Mixed practice.** Use [[#Mixed practice|Mixed practice]] to combine targeted review with a fresh attempt.

Use the lesson checkboxes to record what you can explain or do. The website saves that progress in the current browser. Use [[99.02 - Practice Quick Capture|Practice Quick Capture]] to record what happened during an attempt, including which hint you used and what to try next.

## How to follow a problem group

Start with the [[00.01 - Topic Practice Map#Guided group sequence|guided group sequence]] when learning a technique. Attempt the visible contract first. Then compare the baseline and alternatives within the note. Open the next problem only after you can explain the changed constraint or output. For an unseen attempt, use the separate cold directory.

## One guided first session

Follow this route when learning the hash-table topic. Because this route cues the approach before the exercise, record this problem attempt as Review/transfer, not Cold. General familiarity with the topic alone does not change exposure.

1. **Check the foundations.** Follow the opening order in [[Start Here]] through [[00.01 - Memory and References|Memory and References]] and [[00.05 - Time and Space Complexity|Time and Space Complexity]]. Skim the [[01.00 - Arrays|Arrays]] and [[01.03 - Strings|Strings]] hubs next, as the roadmap does, then follow any prerequisite links a recall question shows you need.
2. **Read the model.** Open [[02.00 - Hash Tables|Hash Tables]] and answer its recall questions. Keep the general hash-table model separate from Java-specific API guarantees.
3. **Predict before looking up the API.** Write down what you expect from this code:

   ~~~java
   Map<String, Integer> scores = new HashMap<>();
   scores.put("Mina", 8);
   scores.put("Mina", 9);
   ~~~

   Predict the final size, the result of get("Mina"), and whether iteration order is guaranteed. Also predict what determines whether the second key matches the first.
4. **Check the Java contract.** Open [[02.02 - HashMap in Java|HashMap in Java]] and compare your predictions with the documented put/get behavior, equality, iteration, null handling, and cost assumptions.
5. **Try one exercise.** Open [[05.01 - Two Sum|Two Sum]] and solve its visible contract before expanding hints or reference solutions. You may solve the custom prompt locally or use a platform version after checking its exact contract. Since the immediately preceding HashMap review names the technique for this prompt, log this attempt as Review/transfer. General familiarity with hash tables alone would not change the exposure label.

After one guided exercise, use the notes that match your actual uncertainty; there is no required time or problem count.

## Route details

### Learn

Use the ordered theory path in [[Start Here]] and the prerequisite links in [[Overall Roadmap]]. Read a compact overview, trace an example, answer recall questions, then follow deeper links where they answer a specific question. General topic familiarity is compatible with a cold attempt; prior exposure to this prompt or a prompt-specific approach cue before starting makes it Review/transfer.

### Revise

Start from a skill or topic you struggled with in your own practice. Use [[Topic Coverage and Outcomes]] to find the library's explanations, traces, implementations, and related practice. Its Present, Partial, and Missing labels describe the notes in this vault, not your ability. Choose a Partial or Missing area when you need the library to provide more material; choose any topic when your own attempt shows a knowledge gap.

Then take a specific next action:

| What was difficult | Next action |
|---|---|
| The rule or invariant was unclear | Open its theory note, follow one worked trace, and predict the next state before reading the answer. |
| A Java method, collection contract, or cost was uncertain | Open the focused Java API note and check the relevant operation and assumptions. |
| The code failed an edge case | Re-state the visible contract, add a small boundary or duplicate test, and trace the changed state. |
| You needed a hint or saw the solution | Record that evidence, then try a fresh, unseen prompt without opening its technique map or solution first. Mark it Review/transfer if the preceding theory or map cued the approach for that prompt; general topic familiarity alone does not change exposure. |

### Try a cold problem

Choose a title you have never attempted or read from the [[00.00 - Problem Solving#Cold attempt directory|cold attempt directory]]. Read its visible contract and examples. Start with the hints, solution, and technique links folded. Use the [[00.01 - Topic Practice Map|Topic Practice Map]] after the attempt to connect your approach to the theory. The [[99.02 - Practice Quick Capture#Session|capture template]] defines how to record prior exposure and help received.

Use [[99.01 - Google SWE Interview Readiness|Google SWE Interview Readiness]] to debrief and copy [[99.02 - Practice Quick Capture|Practice Quick Capture]] for evidence. One successful attempt is useful evidence for that prompt; it does not prove mastery of the topic.

## Mixed practice

1. Read the main gap and next action from your last capture. Use the [[00.01 - Topic Practice Map|Topic Practice Map]] to choose a focused review exercise for that gap. A retry from memory counts as **Review/transfer**.
2. For a fresh attempt, choose an unseen title from a different numbered section of the [[00.00 - Problem Solving#Cold attempt directory|cold attempt directory]]. Keep the map, tags, and solution closed for this selection. If the local prompts are familiar, choose an unfamiliar public practice problem with the tags hidden or ask a partner to give you only the contract and neutral examples from a different topic. Treat an equivalent prompt or a prompt-specific approach cue seen before starting as **Review/transfer**. General familiarity with a topic is compatible with a cold start.
3. Attempt the visible contract and examples. Clarify the result, explain your approach aloud, write Java, and check a case that could break it. If you open a hint or receive help during the attempt, record where it entered your reasoning.
4. Use the [[99.01 - Google SWE Interview Readiness#Attempt to debrief|debrief guide]] and [[99.02 - Practice Quick Capture|Practice Quick Capture]]. Record one gap and choose a follow-up that addresses it. Retry from memory for review or choose a fresh uncued prompt to check transfer.

For an optional standalone candidate-style Java session, use the [Java Coding Mock guide](<../Interview Preparation/02.01 - Interview Preparation - Java Coding Mock.md>). The mixed-practice route above remains the way to pair a targeted review with a fresh attempt.

## Custom prompts and platform variants

The problem notes in this library are self-contained exercises that can be solved locally. They are not all copies of platform problems or verified Google interview questions. If you practice on LeetCode or another platform, read that platform's own statement, examples, and constraints. Compare its contract with the library prompt before transferring an approach; similarly named problems can differ.

## Run a custom prompt locally

Choose a Java method signature that matches the prompt's input and return contract; for Two Sum, you could write static int[] twoSum(int[] values, int target). Call your method from a scratch main with explicit checks for the prompt examples and a boundary:

~~~java
public static void main(String[] args) {
    int[] ordinary = twoSum(new int[]{2, 7, 11, 15}, 9);
    if (ordinary.length != 2 || ordinary[0] != 0 || ordinary[1] != 1) {
        throw new AssertionError("ordinary example");
    }

    int[] pair = twoSum(new int[]{3, 3}, 6);
    if (pair.length != 2 || pair[0] != 0 || pair[1] != 1) {
        throw new AssertionError("duplicate values");
    }

    int[] missing = twoSum(new int[]{1, 2, 3}, 100);
    if (missing.length != 0) {
        throw new AssertionError("no-match example");
    }

    int[] boundary = twoSum(new int[]{Integer.MAX_VALUE, Integer.MAX_VALUE}, -2);
    if (boundary.length != 0) {
        throw new AssertionError("extreme-value boundary");
    }
}
~~~

Run the prompt's other visible examples too. If you choose a platform version, compare its own examples and constraints with the library contract before treating them as the same exercise.

## After an attempt

For a complete fictional example that moves from clarification through debrief, see [[99.01 - Google SWE Interview Readiness#Worked interview walkthrough|Worked interview walkthrough]].

First check the returned result against the prompt contract and its visible examples. Add a boundary, duplicate, empty, or no-solution case that exercises the rule you were least certain about. Record what happened in [[99.02 - Practice Quick Capture|Practice Quick Capture]], then choose one next action:

- If a search invariant was unclear, open [[02.01 - Binary Search Boundaries|Binary Search Boundaries]], write the lower/upper lo-hi trace for [1, 2, 2, 5] and target 2 yourself, then check for results 1 and 3.
- If a Java map operation was uncertain, open [[02.02 - HashMap in Java|HashMap in Java]], predict the result and size after storing the same key twice, then check the contract. Recheck the two-distinct-indices state in the folded [3, 3] trace in [[05.01 - Two Sum|Two Sum]].
- If you needed a hint or opened a solution, record where it helped. Choose a retry from memory for review or a fresh uncued problem from the [[00.00 - Problem Solving#Cold attempt directory|cold attempt directory]]. Log a prompt-specific cue encountered before starting as Review/transfer.

## Keep practice evidence actionable

Use one [[99.02 - Practice Quick Capture|Practice Quick Capture]] copy per attempt. Record a prompt label and public source when permitted, whether a hint or reference was opened, and one concrete observation. Choose the next note or unseen prompt to address that observation. Keep reusable explanations in the library and personal timing, mistakes, and confidence evidence in your capture.
