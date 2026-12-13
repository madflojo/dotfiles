# Evaluating this skill

Use this reference when changing the skill or assessing compatibility, not
when performing an ordinary engineering review. It defines a procedure, not
a claim that every listed test or model has already passed.

## Define the comparison first

Before editing, choose representative requests and observable pass/fail criteria.
Use the bundled scenarios as starting points, then add real failures or feedback.
Include focused review, a multi-persona artifact panel, a decision question,
round-three success/escalation, and missing/invalid evidence as relevant.
Include canonical title/ID validation, legacy normalization, unknown-name
rejection, additive default preservation, mixed work, focused depth changes,
commit/PR evidence reuse and equal-quality/read-only third-party review.
Treat cases taught by the worked examples as regression/rehearsal evidence.
Before claiming transfer, add a held-out task with materially different facts.

Keep discovery tests separate from execution tests. For discovery, give a fresh
agent only skill names/descriptions and candidate requests; withhold bodies.
Include both triggering requests and unrelated implementation/translation/early
exploration. Run in neutral context without a policy that independently requires
review, or state that policy explicitly. An enabled skill is not evidence that
it was selected correctly.

## Run controlled executions

1. Run the same request and raw fixtures without the skill, or against the
   previous version, before comparing the revised version. Keep model, tools,
   policy, task and allowed side effects matched. Record unavoidable differences.
2. Give a separate fresh consumer the skill and the same request/fixtures,
   without expected answers, suspected defects, author history or peer results.
   Reviewers in an actual panel still follow the independence contract.
3. Supply only the policy excerpt needed by a policy-dependent case. Do not
   copy an AGENTS entrypoint that resolves missing companions into the live home
   directory and call that an isolated fixture. Standalone cases use only their
   stated project policy and this skill's defaults.
4. Observe which references the consumer loads, its actual output/actions,
   skipped steps, ambiguity, and unauthorized scope expansion. Compare against
   the predefined criteria after execution, not by teaching the expected answer.
5. Correct demonstrated gaps and rerun affected cases. Preserve earlier results
   and label supplied-state simulations separately from actual panel executions.

Use isolated workspaces or read-only preparation tasks. Evaluation does not
authorize real publication, deployment, contacting consumers, or new schedules.
Do not add dependencies or a benchmark service just to perform this procedure.

## Record coverage and limits

For each run record skill version/digest, request and fixture identity, model and
version if exposed, tools/policy, actual execution ID, observations, criterion
results and unrun checks. Keep the evidence outside the reviewed skill target.
Report descriptive differences from a small comparison; do not generalize a
single task into a performance or reliability benchmark.

Test each model actually intended for use. For intended Claude deployments,
evaluate the relevant Haiku, Sonnet or Opus models independently where
available; a Codex execution cannot establish their behavior. If the runtime
or account does not expose a target model, mark that coverage unverified and
identify the missing run. Structural validators, scenario inspection, actual
agent execution and human feedback establish different claims. Never infer
executed coverage from authored cases.
