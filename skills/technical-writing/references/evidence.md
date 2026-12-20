# Evidence, decisions, and review

## Establish what the source supports

Read the relevant specification, decision, implementation, measurements,
or supplied notes. Check which version and environment they describe.
A design can describe intended behavior while the deployed system differs.
State that difference when it affects the reader.

| Claim | What to include |
| --- | --- |
| Observation | Event, conditions, and method of observation. |
| Assumption | What the argument depends on and how to check it. |
| Hypothesis | Possible cause and evidence that distinguishes alternatives. |
| Requirement | Actor, trigger, obligation, and observable outcome. |
| Proposal | Change, criteria, costs, and open questions. |
| Decision | Choice, scope, rationale, status, and approval history. |

Use present tense for established behavior and past tense for completed
events. Mark proposed behavior explicitly. Do not let “will” imply approval
or delivery when a change remains under discussion.

## Remove opinion without creating certainty

- Do not turn “I believe the queue caused the delay” into “The queue caused
  the delay.” If the cause is unknown, label it as a hypothesis. If timing
  data exists, report what the timings show.
- Replace value judgments such as “better,” “robust,” or “scalable” with
  the relevant criterion and evidence. If evidence is absent, identify the
  open question. Do not invent a number to make the sentence concrete.
- Attribute a documented stakeholder concern when it explains a constraint.
  Distinguish a preference from a binding requirement.
- Support a recommendation with the requirement, the mechanism that meets
  it, and the cost. If the evidence does not distinguish options, leave
  the choice open.
- Place a source link beside the claim it supports. Preserve limitations,
  dates, sample sizes, versions, and scope where they affect interpretation.
  Label hypothetical numbers and distinguish them from measured results.

## Protect technical meaning

Preserve the source's level of obligation. Follow any defined project terms.
Do not silently substitute one of these meanings for another.

| Expression | Meaning to preserve |
| --- | --- |
| must, must not | Obligation or prohibition |
| should | Recommendation that permits exceptions |
| may | Permission, or possibility when the context clearly says so |
| can | Capability |
| might | Uncertain outcome |

If “may” is ambiguous, write “is permitted to” or “might” once the meaning
is known. Do not infer permission from capability. Preserve strict and
inclusive bounds, negation, exceptions, and quantifiers such as “each”
and “at least one.”

For example, a timeout records the end of the client's wait. The server
might still have completed the operation. “The request failed” would
assert an outcome the client has not established.

## Final checks

1. Scan headings and the opening. Can readers identify the purpose, status,
   and relevant constraints before acting?
2. Trace each substantive conclusion to evidence. Compare the edited text
   with the source for changes to actors, quantities, units, time windows,
   order, concurrency, conditions, exceptions, and obligations.
3. Try the reader's task using only the document. Check a normal case and
   a failure or boundary case. Flag an unverified command or unsupported
   result. Never report a walkthrough as an executed test.
4. Check terminology, pronouns, full forms, sentence flow, headings, link
   labels, and literal text. Remove repetition without deleting qualifications.
5. For a review, identify the passage, the likely misunderstanding, and the
   smallest correction. Separate factual errors from optional style changes.
   For a draft, keep editorial notes outside the document. Retain material
   uncertainties that the reader needs to understand the subject.

If missing information changes the decision or makes a step unsafe, request
that information before presenting the affected part as complete. Continue
with the supported portions.
