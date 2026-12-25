# Compare the options

During a build, compare materially different options internally whenever
they arise. Include leaving things alone when that is a real choice. Skip
trivial variations. For each option, use the same workload and constraints.

1. **Goal.** Will this solve the consumer’s actual problem?
2. **Functional requirements.** Does it do what consumers need, including when
   something fails?
3. **Nonfunctional requirements.** Does it meet each required quality target
   under the expected conditions?
4. **Complexity.** What gets easier or harder for whom, and what must they
   understand at once?
5. **Responsibility.** Does the owner have the information and authority to
   make this decision?
6. **Size of solution.** Could a smaller change meet the same needs?
7. **Consistency.** Will this behave the way users and maintainers expect here?
8. **Reuse.** What can we use without stretching its purpose or coupling
   unrelated work?
9. **Usability.** Is the right path the easiest path?
10. **Operational overhead.** Who will operate, monitor, upgrade, support and
    recover it?
11. **Testability.** Can we reliably exercise the behavior and its failure
    paths, preserve existing guarantees and catch a plausible mistake?
12. **Maintainability.** How easy is it to locate, understand, diagnose,
    change or remove this behavior, and where does the change add, remove
    or shift technical debt?
13. **Performance.** How much headroom remains at the expected load?
14. **Resource utilization.** What capacity, memory, storage or bandwidth does
    it consume?
15. **Implementation effort.** How much work will it take to build and test?
16. **Future-proofing.** Can it accommodate the changes we actually expect?
17. **Cost to undo.** How hard is it to reverse the decision and restore
    correct behavior?

For rows 1–3 use **meets**, **partially meets**, **misses** or **unknown**.
Identify individual unmet constraints and conflicts with the goal. A hard
requirement still applies even when every other row looks good.

For each material remaining row, rate risk or burden **low**, **moderate**
or **high**. Use **unknown** for insufficient evidence. Skip irrelevant rows.
For usability, consider someone doing the task without special knowledge.
Keep effort to build and test separate from work that recurs after delivery.
Never total the ratings.

## Explain the decision

For approval or a consequential explanation, show only the comparison the
reader needs. Name the deciding tradeoff, the downside to accept and what
evidence would change the choice. Keep private reasoning private.

Suppose the agreed export deadline is five minutes. Both options produce
correct files in a representative trial.

| Criterion | Existing export | Parallel export |
| --- | --- | --- |
| Goal | Meets | Meets |
| Functional requirements | Meets | Meets |
| Nonfunctional requirements | Meets, four minutes | Meets, two minutes |
| Operational overhead | Low, existing job | Moderate, tune worker limits |

Recommend keeping the existing job. It leaves one minute of headroom and
avoids managing workers. Revisit if projected volume puts the deadline at risk.
