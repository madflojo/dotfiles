# Writing rules for technical documentation

## Lead with useful information

- Identify what readers already know and what they must learn to act.
  Explain project-specific concepts even when readers know the technology.
- Start with the answer, task, decision status, or unresolved question.
  Move background below the point it supports. Keep a limitation beside
  the claim it changes, even in the summary.
- Introduce one new concept at a time. Explain the normal case before
  describing variations. Repeat the key term when moving from an
  explanation to its consequence so readers can follow the connection.
- Front-load distinguishing words in headings. Prefer “Retry limits” to
  “Additional information about configuring retries.” Use sentence case
  and preserve product names and identifiers.
- Use parallel headings at the same level. Start task headings with verbs
  and reference headings with subjects. Maintain a logical heading hierarchy
  and provide linked navigation for long documents.

## Be helpful and objective

Combine a helpful tone with factual statements. Anticipate a likely question
and answer it near the relevant step. Do not add a greeting, anecdote,
rhetorical question, sales pitch, joke, or personal endorsement.

- Describe the condition without blaming the reader. Replace “You obviously
  forgot the region” with “The request requires a region. Set the region
  before submitting the request.” Only give that fix if supported.
- Remove “just,” “simply,” and “easy” when they judge the reader's effort.
  Keep necessary steps even when experienced users find them routine.
- Refer to people by relevant roles. Use neutral terms and singular “they”
  where applicable. Avoid assumptions about ability, background, or location.
- Use third person in formal analysis. Address the reader directly in
  instructions. Avoid an ambiguous “we” when a named team owns an action.
- Do not use contractions in original prose, including headings and captions.
  Use “cannot,” “does not,” and “it is.” Distinguish possessives
  from contractions. Preserve verbatim quotations, interface text, errors,
  identifiers, commands, and code, even when they contain contractions.

## Build clear sentences and paragraphs

- Aim for 10–20 words per sentence. Review longer sentences for competing
  actions, buried conditions, and nested clauses. Keep a short command short.
  Leave a longer sentence intact when splitting obscures a dependency.
- Prefer subject, verb, object. Replace “Validation of the token is performed
  by the gateway” with “The gateway validates the token.” Use passive voice
  when the actor is unknown or the result matters more. Never guess an actor.
- Put a necessary condition before the action. Keep “only” beside what it
  limits. “Only administrators can export logs” restricts the actor.
  “Administrators can export only logs” restricts the exported data.
- Replace an ambiguous “this,” “it,” or “they” with the relevant noun.
  In “The proxy calls the worker before it restarts,” identify which
  component restarts. If the source does not say, flag the ambiguity.
- Keep articles and connecting words that clarify relationships. Use
  “before” for order, “while” for overlap, “if” for a condition, and
  “because” for a supported cause. A sequence alone does not prove causation.
- Open each paragraph with its topic. Follow with the mechanism, evidence,
  or consequence. Start a new paragraph when the subject changes. Treat
  four to six lines as a rough readability check on fixed layouts. Let
  text reflow on different screens.

## Choose precise, familiar vocabulary

1. Prefer a familiar word when it preserves the same meaning. Otherwise,
   keep the exact technical term and explain it. Use the established
   project or industry term. Keep one name for each
   concept across diagrams, tables, examples, and prose. Do not rotate
   through “job,” “request,” and “message” unless they are different things.
2. Explain specialized terms through behavior. For example, “The pool is
   saturated when every connection is in use. New requests wait for a
   connection.” Include the second sentence only if the pool queues requests.
3. Break up long noun groups. Replace “client request retry interval setting”
   with “the interval between client retries.” Preserve official names
   in full on first use. Define a short name only if it is unambiguous.
4. Expand unfamiliar abbreviations on first use. Introduce a shortened form
   only if readers will encounter it again. Keep familiar terms such as
   HTTP when the intended audience knows them.
5. Remove redundant pairs and empty introductions. Replace “perform an
   analysis of” with “analyze” and “in order to” with “to.” Avoid slang,
   regional expressions, idioms, and metaphors that require local knowledge.

## Make the structure accessible

- Use bullets for unordered items, numbers for sequences, and tables for
  related values that readers need to compare. Keep list items parallel.
  Turn a sentence with several alternatives into a list when readers
  need to match each condition to a different action.
- Label columns with the quantity and unit. Use explicit row and column
  headings. Explain missing values instead of leaving ambiguous blanks.
- Write meaningful link text such as “Retry policy” instead of “here.”
  Keep essential instructions in the text, even when a link adds detail.
- Describe the information a figure conveys. Identify components by name
  and status in text. Do not rely on color, position, or an image alone.
