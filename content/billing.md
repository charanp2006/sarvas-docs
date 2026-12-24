---
title: Credits & billing
slug: billing
group: AI & billing
icon: wallet
aliases: cost pricing tokens checkout pending payment wallet refund
summary: Check the cost of hosted AI, track a purchase and avoid paying twice when a confirmation is delayed.
status: published
updated: 2026-12-24
---

## Before spending credits

Open **AI & billing** to see the current balance, offered packs and recent activity. This page depends on the deployment and may be unavailable in a demo. Check the displayed price and model before proceeding.

For the default model and repository workflows, 1,000 tokens correspond to one credit in the reviewed billing model. Input and output count. A request using 1,381 tokens would cost 1.381 credits on that rate. External models can have different rates.

## Estimates and actual usage

A request estimate helps limit the size of your instructions. Actual use may include retrieved source, model responses and multiple phases. Approved work can spend the requester's credits even if someone else approves it.

## Pending payment

1. Wait for the payment provider to return you to SARVAS.
2. Open **Unconfirmed checkouts** and choose **Check payment** on the existing entry.
3. Confirm the transaction in **Recent activity** and check the balance before starting another purchase.

If the payment succeeded but credits are missing, contact the operator privately with the payment reference. Never post card details or keys in a public issue.

On the hosted site, checkout and card details are handled by Razorpay or Dodo Payments. SARVAS stores the checkout and payment identifiers, amount and token usage associated with the account.

## Which key pays?

A [personal provider key](/models#use-a-personal-key) bills supported web workflows through your provider. A [SARVAS developer key](/api) uses the SARVAS account balance. Signing out does not revoke developer keys.
