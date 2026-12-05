# Work together on Pine View with GitHub

Follow one small change from proposal to publication. This guide uses GitHub in your browser: you need a GitHub account, but you do not need to install Git or have write access to Pine View to contribute.

## Overall guidance

| Term | What it means here |
|---|---|
| Repository (repo) | The project files and their change history. [Pine View](https://github.com/cknzraposo/pineview) is the original, or **upstream**, repository. |
| Fork | A copy of the repository under your GitHub account. You can edit it without changing upstream. |
| Branch | A separate line of work. Start a new **topic branch** for each change. Pine View's default branch is called `master`, not `main`. |
| Commit | A saved change with a message describing it. **Push** means sending local commits to GitHub. The browser editor saves commits directly on GitHub, so there is no separate push step. |
| Pull request (PR) | A proposal to bring changes from a **head** branch into a **base** branch. The PR holds the discussion, file changes and checks. Opening a PR does not change `master`. |
| Review and check | A **review** is feedback from a person or Copilot. A **check** is an automated result, such as the `build` job. A green check is not a review or a merge. |
| Merge and deploy | **Merge** puts the accepted changes into the base branch. **Deploy** publishes the built site. The Actions workflow does that separately after changes reach `master`. |

## Choose who does what

| Role | Responsibility |
|---|---|
| Contributor (PR author) | Proposes one change, explains how they checked it and responds to feedback. A fork is enough; upstream write access is not required. |
| Reviewer | Reads the changes, tests or checks claims as needed, and explains what should change and why. A subject expert can leave comments even if they cannot merge. |
| Maintainer | Coordinates work, checks the latest revision and CI, approves workflow runs when GitHub prompts, and decides whether to merge. |
| GitHub Copilot and Actions | Copilot gives advisory feedback on eligible PRs. Actions runs tests and builds the site; it deploys only on the configured deployment path. Neither replaces the maintainer's decision. |

## 1. Agree on a small change

For a first contribution, find one unclear sentence in the [content authoring guide](content-authoring.md). Read the current `master` version and check [open pull requests](https://github.com/cknzraposo/pineview/pulls) for overlapping work. Agree on the change with a maintainer if this is a group exercise. Pick a contributor, a reviewer and someone with merge permission. Use a real improvement for a public PR; practise in a separate training repository if there is nothing to fix.

Use example data only. Do not put credentials, private records, or internal information in a file, commit message, or public PR comment.

## 2. Contributor: fork, edit and save

1. Sign in to GitHub. Open [Pine View](https://github.com/cknzraposo/pineview), select **Fork**, choose your account as the owner, and select **Create fork**. Copying only the default branch is enough. If you already have a fork, open it instead.
2. On your fork, select `master`. If it is behind upstream, choose **Sync fork** and then **Update branch**. If GitHub reports conflicts, stop and ask for help rather than discarding work.
3. On your fork, open the branch dropdown, type `clarify-content-guide`, and select **Create branch** from `master`. Check that the repository owner is your account and the selected branch is `clarify-content-guide`.
4. Open [the authoring guide in the repository](https://github.com/cknzraposo/pineview/blob/master/docs/content-authoring.md) for reference. On **your fork and topic branch**, open `docs/content-authoring.md`, select the pencil icon (**Edit this file**), and make the agreed edit. Check the preview.
5. Select **Commit changes**. Enter a message that explains the edit, such as `Clarify where page copy lives`. Save to `clarify-content-guide`, not `master`. If you work locally instead, see the [README setup and test commands](../README.md#run-locally); only claim checks you actually ran.

## 3. Contributor: open the pull request

1. In the [upstream repository](https://github.com/cknzraposo/pineview), open **Pull requests** → **New pull request** → **compare across forks**. If GitHub shows a **Compare & pull request** banner, you can start there instead.
2. Set **base repository** to `cknzraposo/pineview` and **base** to `master`. Set **head repository** (or **head fork**) to `YOUR-USERNAME/pineview` and **compare** to `clarify-content-guide`. Read these selectors before submitting: the change should go **from your fork into Pine View**, not the reverse.
3. Review the file comparison (the **diff**). If it shows more than your intended edit, fix your branch or ask for help before opening the PR.
4. Use a short title and fill in the PR template. For example: “Clarified where page text is edited so a new contributor can find it. Checked the Markdown preview; local tests not run.” Link the related issue if there is one. Flag any changes to workflows, deployment, dependencies or content parsing for the maintainer.
5. Select **Create pull request** when ready. Use **Create draft pull request** if you are not ready for review, then select **Ready for review** when you are. Share the PR link with the reviewer. Ask whether they can review it; a maintainer can request a review in the **Reviewers** panel when permissions allow.

## 4. Reviewer and contributor: review and revise

1. **Reviewer:** Read the goal on **Conversation**, then open **Files changed**. Check that the diff solves the stated problem, stays within scope and keeps existing behaviour. For this exercise, follow the edited sentence as if you were new to the repo and verify it points to the right file or action.
2. **Reviewer:** Use the `+` beside a changed line to start a comment. Explain the issue and the expected result: “This says page copy lives in React. Could you point readers to `content/pages/` so they know where to edit it?” Mark suggestions that are optional. If you started a review, choose **Review changes** or **Finish your review**, select **Comment**, **Approve** or **Request changes** as appropriate, and **Submit review**. Pending comments are not visible to others until submitted.
3. **Contributor:** Reply in the review thread. If a change is needed, edit and commit again on the **same topic branch** in your fork. The PR updates automatically; do not open a second one. Explain what you changed and ask for another look when ready.
4. **Both:** Treat Copilot feedback like a suggestion, not a verdict. GitHub automatically requests one Copilot review for eligible PRs into `master` when ready. Pine View's rule does not review drafts or automatically re-review later commits. A maintainer can request a re-review or delegate a selected finding via **Fix with Copilot** if available and authorised for the branch. Otherwise the author can make the fix. A person still validates the result and decides whether to merge.

## 5. Maintainer: check, merge and verify

1. Inspect the latest diff, review threads and check results. If GitHub holds a fork's workflow, inspect what CI will run before selecting **Approve and run workflows** on the PR's **Conversation** tab. Check workflow changes, scripts and dependencies that CI will run, and any changes to deployment or content parsing. If the change is not safe to run or you cannot tell what will run, leave it pending and ask the author to clarify or narrow it. Do not move it to a privileged workflow to get a check result. Approval lets CI run; it does not approve the PR.
2. `master` requires a PR, a branch up to date with `master`, and a passing `build` check. If the branch is behind, use **Update branch** on the PR if GitHub offers it and you have permission; otherwise ask the contributor to update **the PR's topic branch** from upstream `master`. Syncing the fork's default branch alone does not update an existing PR. If a check fails, open its details, identify the failure, and ask for a fix on the same branch. Recheck after each update.
3. When feedback is addressed and the latest checks pass, a maintainer with permission uses the **Merge pull request** menu and confirms the merge. Do not bypass branch protection. The author can then delete the topic branch and sync their fork before the next change.
4. The PR build does not publish to the live site. After merging, open [Actions](https://github.com/cknzraposo/pineview/actions/workflows/pages.yml), find the run for the push to `master`, and check that `build` and `deploy` succeeded. For a visitor-facing change, open the [Pine View site](https://cknzraposo.github.io/pineview/) and verify the affected page. For this repository-only documentation exercise, verify the edited text on GitHub instead.

## Practise a handoff

After the exercise, each person should be able to point to a different piece of evidence: the contributor shows the commit on their fork and the PR diff; the reviewer shows the submitted feedback and the revised line; the maintainer shows the passing check, the merge, and where the result can be seen. Rotate roles on the next change. If nobody in the group has upstream merge permission, practise the first two roles and ask a maintainer to explain the final decision.

For more detail, see GitHub's guides to [forking a repository](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo), [opening a pull request from a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork), and [reviewing proposed changes](https://docs.github.com/github/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request).
