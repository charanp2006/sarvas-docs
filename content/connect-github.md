---
title: Connect GitHub
slug: connect-github
group: Getting started
icon: github
aliases: missing repo login sign in oauth install access
summary: Sign in with GitHub and choose which repositories the SARVAS App can access.
status: published
updated: 2026-12-17
---

## Sign in

Choose **Connect GitHub** on the SARVAS homepage. Review the authorization on GitHub and return to the same SARVAS site. If the site restricts access, its administrator must allow your GitHub login.

Signing in identifies you. A separate GitHub App installation controls which repositories SARVAS can see.

## Install the App

1. Choose **Install the GitHub App** if the link is available. Otherwise ask the site owner for the installation link.
2. Choose the account or organization that owns the project. Select **Only select repositories** and add the intended project.
3. Review the permissions and save the installation. If GitHub asks for organizational approval, wait for the owner to accept.
4. Return to the dashboard and refresh. Select the repository to check its [review rules](/repository-rules).

## Missing repository

Confirm you can open it on GitHub using the same account. Check the installation's repository list and ask the site administrator about any repository allowlist. A SARVAS role cannot grant GitHub access.

## Disconnect

Sign out to end your browser session. To remove access, review authorized applications and installed GitHub Apps in GitHub settings. Removing an installation can affect everyone in the organization. [Developer keys](/api) must be revoked separately.
