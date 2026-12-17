---
title: Repository rules
slug: repository-rules
group: Getting started
icon: rules
aliases: branch protection ruleset blocked review missing
summary: Require a human review on the target branch so SARVAS can verify the repository before it processes requests.
status: published
updated: 2026-12-17
---

## Check the warning

Open the repository and read the branch name in the warning. SARVAS checks review rules before Ask and Build and checks the target again when approving work. The repository administrator can configure the rule. Other users can send the administrator the request shown on the page.

![Sample acme/shop warning with Open GitHub rulesets and Check again buttons.](rules.png)

## Set up a ruleset

1. Open **Settings → Rules → Rulesets** in the GitHub repository. Edit a branch ruleset or create a new one.
2. Set enforcement to **Active**. Include the branch shown in SARVAS under **Target branches**. Check exclusions too.
3. Enable **Require a pull request before merging** and require at least one approving review. Save the ruleset.
4. Return to SARVAS and choose **Check again**. When verification succeeds, the warning clears.

> **Coordinate with your team**
>
> These rules apply to everyone working on the targeted branch. Make sure a reviewer is available before enabling them.

## Still blocked?

**Missing** means the effective rules did not meet the requirement. Check the exact branch, enforcement and approval count. **Unknown** means GitHub could not confirm the rule. Check access and retry without disabling protection.

SARVAS approval and GitHub review are separate decisions. See [Approvals](/approvals).
