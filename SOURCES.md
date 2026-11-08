# Sources

Every figure on the map, with the snapshot it belongs to and the source it came from. The point of this table is that you can audit the whole map without opening a single JSON file.

**Column meanings.** `id` is the component id in `model/<date>.architecture.json`, so a row here binds to a node there. `Confidence` is the reading confidence recorded when the source was read, not a prediction about the future: a 0.97 figure can still be superseded tomorrow, and that is what the next snapshot is for.

**Source hierarchy.** A row is only as good as its source type.

| Type | Status | Marker |
|---|---|---|
| A page on `microsoft.com` or `learn.microsoft.com` | Primary, accepted | none |
| A Microsoft-published PDF, cited with edition, page and download date | Primary, accepted | none |
| The Azure retail price API, cited with meter name and effective date | Primary, accepted | none |
| An internal Kesslernity research note | Not auditable by a reader | **[internal]** |
| A reseller, partner or news article | Rejected, never in the model | not present |

Rows marked **[internal]** are carried because they record a reading that was made at the time and cannot now be re-read at the original URL. They are a weakness, not a feature, and each one is a standing job: replace it with the Microsoft page it was taken from, or drop the figure. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Snapshot `2026-05`

The state of the published terms as at May 2026, before the 1 July 2026 commercial pricing update and before Copilot Cowork reached general availability.

| id | Surface | Kind | Figure | Source | Conf. |
|---|---|---|---|---|---|
| `seat-m365-e3` | Microsoft 365 E3 | seat | $36.00 user/month, annual commitment | [2026 M365 packaging and pricing updates](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates), Old Price column: Microsoft 365 E3, 8%, $36.00 to $39.00, effective July 1, 2026 | 0.97 |
| `seat-m365-e5` | Microsoft 365 E5 | seat | $57.00 user/month, annual commitment | [2026 M365 packaging and pricing updates](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates), Old Price column: Microsoft 365 E5, 5%, $57.00 to $60.00, effective July 1, 2026 | 0.97 |
| `seat-m365-e7` | Microsoft 365 E7 | seat | $99.00 user/month, paid yearly | [Pricing update FAQ](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ): "Microsoft 365 E7 pricing is not changing as part of this update", cross-read with the live plans page on 8 Nov 2026 | 0.95 |
| `seat-copilot-addon` | Microsoft 365 Copilot add-on | seat | $30.00 user/month, paid yearly | [Pricing update FAQ](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ): "It does not apply to standalone Microsoft Teams or Copilot SKUs" | 0.96 |
| `seat-copilot-business-smb` | Microsoft 365 Copilot Business (SMB add-on) | seat | $21.00 list, $18.00 promotional, user/month | **[internal]** Kesslernity fact check, May 2026: the $18 figure is the Copilot Business (SMB, up to 300 users) promo against a $21 standard | 0.95 |
| `seat-agent-365` | Microsoft Agent 365 | seat | $15.00 user/month, paid yearly | [Partner Center announcements, June 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-june): "For new Agent 365 purchases beginning June 1, customers must have one of the following prerequisite licenses", with the figure on the live additional-services pricing page | 0.95 |
| `incl-first-party-copilot-experiences` | First-party Copilot experiences inside the seat | allowance | included, no incremental charge | **[internal]** Kesslernity billing-framing note, corroborated by the inclusion bullets on [microsoft.com/en-us/microsoft-365-copilot/enterprise](https://www.microsoft.com/en-us/microsoft-365-copilot/enterprise) | 0.95 |
| `incl-prebuilt-agents` | Microsoft pre-built agents | allowance | included, no separate metering | **[internal]** Kesslernity billing-framing note: pre-built Researcher, Analyst and Facilitator agents are licence-covered, no credits | 0.95 |
| `incl-work-iq-grounding` | Work IQ grounding inside Copilot | allowance | included, no incremental charge | **[internal]** Kesslernity Work IQ fact pack, 22 July 2026: Work IQ introduced at Ignite on 18 Nov 2025, APIs announced 2 June 2026, so no public API surface existed in May 2026 | 0.95 |
| `meter-copilot-credits` | Copilot Credits | pool | $0.01 per credit, Copilot Studio scope only | **[internal]** Kesslernity platform-facts note recording the Azure retail price API carrying both meters, "Pay As You Go Message" effective 2024-12-01 and "Pay As You Go Copilot Credit" effective 2025-09-01, both $0.01; Copilot Studio Licensing Guide change log, September 2025 | 0.95 |
| `rate-paygo` | Pay-as-you-go Copilot Credit meter | metered | $0.01 per Copilot Credit | **[internal]** Kesslernity platform-facts note, Azure retail price API meter "Microsoft Copilot Studio - Pay As You Go Copilot Credit" effective 2025-09-01, verified 7 Sep 2026 | 0.95 |
| `pack-capacity` | Copilot Credit capacity pack | pool | 25,000 Copilot Credits per pack per month; list price not first-party verified at this date | [Copilot capacity packs](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs), `ms.date` 2026-04-29, which pre-dates this snapshot | 0.95 |
| `prepaid-p3` | Copilot Credit Pre-Purchase Plan (P3) | pool | one-year prepaid commitment; tier table not recovered for this date | **[internal]** Kesslernity Work IQ fact pack, 22 July 2026, recording the 27 October 2025 P3 announcement offering only "Contact your Microsoft account team" | 0.95 |
| `meter-cowork` | Copilot Cowork | metered | none published | [Cowork GA announcement](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/), grace clause naming Frontier users "March 30 to June 16" | 0.95 |
| `meter-copilot-studio` | Microsoft Copilot Studio agents | metered | per-feature rate table not recovered for this date | [Messages management requirements](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management); the earliest edition read carries `ms.date` 2026-06-11, after this snapshot | 0.95 |
| `meter-copilot-chat-unlicensed` | Copilot Chat and SharePoint agents | metered | $0.01 per credit via pay-as-you-go, or drawn from a capacity pack | [Copilot capacity packs](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs), `ms.date` 2026-04-29: "Copilot Credits are the unit of consumption in Microsoft Copilot Chat and SharePoint agents for AI interactions" | 0.95 |
| `ctrl-spend-limits` | Consumption controls | control | no published minimum or default credit limit | [Copilot capacity packs](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs): Power Platform admin center, Manage capacity panel, capacity overage options | 0.95 |

---

## Snapshot `2026-11`

Sources read 8 November 2026. The Credits Guide below is the November 2026 edition of the Microsoft Copilot Credits Guide (`aka.ms/CopilotCredits/LicensingGuide`, 30 pages, downloaded 8 November 2026).

| id | Surface | Kind | Figure | Source | Conf. |
|---|---|---|---|---|---|
| `seat-m365-e3` | Microsoft 365 E3 | seat | $39.00 user/month, paid yearly | [Microsoft 365 enterprise plans and pricing](https://www.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-plans-and-pricing), read 8 Nov 2026 | 0.97 |
| `seat-m365-e5` | Microsoft 365 E5 | seat | $60.00 user/month, paid yearly | [Microsoft 365 enterprise plans and pricing](https://www.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-plans-and-pricing), read 8 Nov 2026 | 0.97 |
| `seat-m365-e7` | Microsoft 365 E7 | seat | $99.00 user/month, paid yearly | [Microsoft 365 enterprise plans and pricing](https://www.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-plans-and-pricing), read 8 Nov 2026. Page blurb verbatim: "Includes Microsoft 365 E5, Copilot, Agent 365, and Microsoft Entra Suite." | 0.97 |
| `seat-copilot-addon` | Microsoft 365 Copilot add-on | seat | $30.00 user/month paid yearly, or $31.50 paid monthly | [Microsoft Copilot enterprise page](https://www.microsoft.com/en-us/microsoft-365-copilot/enterprise) and the additional-services pricing page, both read 8 Nov 2026. Badged "Add-on", with "Eligible Microsoft 365 subscription required. Included in Microsoft 365 E7." | 0.97 |
| `seat-copilot-business-smb` | Microsoft 365 Copilot Business (SMB add-on) | seat | $21.00 list, $18.00 promotional (paid yearly); $25.20 monthly, no promotional monthly rate | [Copilot pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing), read 8 Nov 2026, offer footnote: "This discount offer is available between July 1, 2026, and December 31, 2026." Capped at 300 users | 0.96 |
| `seat-agent-365` | Microsoft Agent 365 | seat | $15.00 user/month, paid yearly | [Additional services plans and pricing](https://www.microsoft.com/en-us/microsoft-365/enterprise/additional-services-plans-and-pricing), read 8 Nov 2026, and [Partner Center announcements, June 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-june) for the prerequisite list | 0.96 |
| `incl-first-party-copilot-experiences` | First-party Copilot experiences inside the seat | allowance | included, no incremental charge | Credits Guide, November 2026 edition, p.27, "Our commitment to the Microsoft Copilot subscription license" | 0.96 |
| `incl-prebuilt-agents` | Microsoft pre-built agents | allowance | included, no separate metering | Credits Guide, November 2026 edition, p.14, verbatim: "There are no incremental charges for Work IQ accessed in Microsoft Copilot experiences such as chats, AI experiences in apps such as Word, Excel, PowerPoint, or agents natively included in Microsoft Copilot such as Researcher, Facilitator and Analyst." | 0.97 |
| `incl-work-iq-grounding` | Work IQ grounding inside Copilot | allowance | included, no incremental charge | Credits Guide, November 2026 edition, pp.14 and 27, verbatim: "Microsoft Copilot is natively built on Work IQ and does not need to leverage Work IQ APIs." | 0.97 |
| `excl-work-iq-apis` | Work IQ APIs are not an entitlement | boundary | no entitlement; consumption billed in Copilot Credits | Credits Guide, November 2026 edition, p.14, verbatim: "Work IQ APIs are not included as entitlements in the Microsoft Copilot license." Separate note on the older Retrieval and Chat APIs: licensed users "were not charged for use of these APIs. This licensing model will continue for now." | 0.97 |
| `excl-custom-agent-grounding` | Custom and third-party agents grounding in tenant data | boundary | metered in Copilot Credits; no separate SKU or per-user licence | [Work IQ extensibility](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/), `ms.date` 2026-10-26, `updated_at` 2026-11-05, re-read 8 Nov 2026, and [Partner Center announcements, June 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-june) | 0.97 |
| `meter-copilot-credits` | Copilot Credits | pool | $0.01 per credit at pay-as-you-go, pooled tenant-wide | Credits Guide, November 2026 edition, p.4. Verbatim scope: "Copilot Cowork, agents and apps built with Microsoft Copilot Studio, AI-powered capabilities in Dynamics 365 and Power Platform, and Work IQ APIs for agents and AI solutions." | 0.97 |
| `rate-paygo` | Pay-as-you-go Copilot Credit meter | metered | $0.01 per Copilot Credit | Credits Guide, November 2026 edition, p.4, verbatim: "Pricing: $0.01/Copilot Credit", billed in arrears at the end of the billing month | 0.97 |
| `pack-capacity` | Copilot Credit capacity pack | pool | $200.00 per pack per month for 25,000 Copilot Credits | [Copilot Studio pricing FAQ](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio): "Copilot Credit capacity packs of 25,000 Copilot Credits each, priced at $200.00 /pack/month", and [Copilot capacity packs](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs) | 0.96 |
| `prepaid-p3` | Copilot Credit Pre-Purchase Plan (P3) | pool | 9 tiers: 300,000 credits at 5%, 1,500,000 at 6%, 3,000,000 at 7%, 15,000,000 at 8%, 30,000,000 at 10%, 75,000,000 at 12%, 150,000,000 at 14%, 225,000,000 at 17%, 300,000,000 at 20% | Credits Guide, November 2026 edition, p.5 tier table, with the self-serve route from [Manage Copilot Credits](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-manage-copilot-credits) | 0.97 |
| `meter-cowork` | Copilot Cowork | metered | none published (per-task figures are a rasterised graphic labelled "rough planning estimates"; use `aka.ms/CopilotCreditPlanningModel`) | Credits Guide, November 2026 edition, pp.6 to 8, and [Cowork documentation](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/), `ms.date` 2026-11-06, `updated_at` 2026-11-07 | 0.96 |
| `meter-work-iq-tools-api` | Work IQ Tools API | metered | 0.1 Copilot Credits per API call | Credits Guide, November 2026 edition, p.13 rate table. The only numeric per-call rate Microsoft publishes anywhere in the guide | 0.97 |
| `meter-work-iq-chat-context-api` | Work IQ Chat and Context API | metered | none published | Credits Guide, November 2026 edition, p.13 rate table. The June 2026 edition carried illustrative per-query ranges and removed them in July 2026 | 0.96 |
| `meter-copilot-studio` | Microsoft Copilot Studio agents | metered | classic answer 1 credit, generative answer 2, agent action 5, tenant graph grounding for messages 10, agent flow actions 13 per 100 actions, text and generative AI tools 1 (basic) / 15 (standard) / 100 (premium) per 10 responses, content processing 8 per page | [Messages management requirements](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) | 0.95 |
| `meter-copilot-chat-unlicensed` | Copilot Chat and SharePoint agents | metered | $0.01 per credit via pay-as-you-go, or drawn from a capacity pack | [Copilot capacity packs](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs). Up to 10 Copilot credit policies per tenant | 0.95 |
| `runtime-copilot-managed-runtime` | Copilot Managed Runtime | runtime | none published | Credits Guide, November 2026 edition, change log Appendix B (September 2026 entry) and pp.8, 16, 24 | 0.95 |
| `meter-sharepoint-onedrive` | Copilot in SharePoint and OneDrive | metered | none published | Credits Guide, November 2026 edition, pp.9 to 11 and change log Appendix B, plus the services table in [Usage-based billing overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits), `ms.date` 2026-10-30, `updated_at` 2026-11-03 | 0.95 |
| `meter-copilot-code` | Copilot Code | metered | none published | Credits Guide, November 2026 edition, pp.11 to 12 and change log Appendix B, plus the services table in [Usage-based billing overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits) | 0.95 |
| `meter-teams-phone-agent` | Teams Phone Agent | metered | none published | Credits Guide, November 2026 edition, pp.21 to 23 and change log Appendix B, plus the services table in [Usage-based billing overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits) | 0.95 |
| `ctrl-cost-management-dashboard` | Cost Management dashboard | control | no charge published for the control surface itself | [Usage-based billing overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits), `ms.date` 2026-10-30, `updated_at` 2026-11-03, read 8 Nov 2026 | 0.96 |
| `ctrl-spend-limits` | Spending policies and limits | control | minimum 2,000 credits per user per month | [Manage Copilot Credits](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-manage-copilot-credits), `ms.date` 2026-10-30, `updated_at` 2026-11-03, read 8 Nov 2026, verbatim: "Monthly budget limit for users: Set at least 2,000 credits per user per month." | 0.96 |
| `ctrl-usage-alerts` | Usage alerts | control | thresholds admin-configurable, no published default | [Manage Copilot Credits](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-manage-copilot-credits), `ms.date` 2026-10-30, `updated_at` 2026-11-03, read 8 Nov 2026 | 0.96 |

---

## Consumption order, as published in November 2026

The current wording is looser than it was in July 2026. The [Manage Copilot Credits](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-manage-copilot-credits) page (`ms.date` 2026-10-30, `updated_at` 2026-11-03) now states only:

> The policy always uses prepaid credits first, whether through capacity packs or through pre-purchase plans, before moving to pay-as-you-go.

So the published order today has two steps: all prepaid first, then pay-as-you-go. The [capacity packs page](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs) agrees from the other side, saying prepaid pack credits "are used first for any Copilot Chat usage" and that usage beyond the prepaid amount is "automatically billed at the per-credit pay-as-you-go rate" with no service interruption.

The earlier, more granular three-step list (capacity packs, then P3 prepaid credits, then pay-as-you-go) was verbatim on the same page in its July 2026 revision and is not present now, so it must not be quoted against the current page. The same goes for the July clause stating that where the linked subscription includes an Agent P3, Agent P3 credits are drawn before any overage billing: that sentence was not found in the November revision and is unconfirmed at this date.

Two consequences are worth stating plainly.

1. **The order only matters where a meter exists.** With a standalone credit policy and no pay-as-you-go meter attached, exhausting prepaid credits does not spill over. It stops the service until credits replenish at the start of the next monthly billing period. That is an outage, not an overage, and it is a different risk with a different owner.
2. **"Prepaid first" draws down two pools with different expiry clocks.** Capacity pack credits replenish monthly and do not roll over. P3 credits expire at the end of the annual term.

---

## What changed between the two snapshots

Each line below is a claim the delta should show. If the diagram and this list disagree, one of them is wrong and that is a bug worth filing.

1. Base suites rose on 1 July 2026 and the Copilot seat did not: Microsoft 365 E3 $36.00 to $39.00 (8%), E5 $57.00 to $60.00 (5%), while Microsoft's licensing news page states "Standalone Microsoft Teams and Copilot SKUs are not included in this update".
2. The $30.00 Copilot add-on list price is identical in both snapshots. The seat did not go metered, a metered layer was added beside it.
3. Microsoft 365 E7 held at $99.00 in both snapshots, confirmed by the pricing FAQ: "Microsoft 365 E7 pricing is not changing as part of this update."
4. Copilot Cowork moved from Frontier early access (available from 30 March 2026, unbilled) to general availability worldwide on 16 June 2026 with usage-based billing, and the seat grants zero Cowork consumption.
5. Work IQ APIs did not exist publicly in May. They were announced 2 June 2026, reached general availability 16 June 2026, and created a boundary Microsoft now states verbatim: "Work IQ APIs are not included as entitlements in the Microsoft Copilot license."
6. Copilot Credits went from a Copilot Studio currency to the tenant-pooled common currency across Cowork, Copilot Studio agents and apps, Dynamics 365 and Power Platform AI, and Work IQ APIs. There is no per-service budget.
7. The pay-as-you-go rate did not move: $0.01 per Copilot Credit in both snapshots.
8. The capacity pack did not move either: 25,000 Copilot Credits per pack per month, now first-party priced at $200.00 per pack per month, but the November Credits Guide drops it from its own purchase-options list and refers it out to the Copilot Studio Licensing Guide.
9. The P3 purchase motion changed: account team only in May, self-serve from the Microsoft 365 admin center since roughly 20 July 2026. The 9-tier table reads 300,000 credits at 5% up to 300,000,000 at 20% in November.
10. The metered service list grew from nothing in the Microsoft 365 admin center to seven rows: Cowork, Advanced work in SharePoint, Advanced work in OneDrive, Work IQ API, Copilot Managed Runtime, Teams Phone Agent and Code.
11. Four of those surfaces are new since September 2026, per the Credits Guide change log: Copilot Managed Runtime (September), then Copilot in SharePoint, Copilot Code, Teams Phone Agent and Contact Center Intelligence (October), then Copilot in SharePoint and OneDrive updated (November).
12. Admin controls moved from the Power Platform admin center to a Microsoft 365 admin center Cost Management dashboard, with identity-based and resource-based spending policies, reader-only roles for finance, a credit-requests workflow, and a Graph-based Cost Management API that reports credits and never currency.
13. Microsoft now publishes a credit floor it did not publish in May: "Monthly budget limit for users: Set at least 2,000 credits per user per month."
14. Agent 365 held at $15.00 but gained hard prerequisites for new purchases from 1 June 2026: Microsoft 365 E5, A5 or Business Premium, or the Defender Suite plus the Purview Suite. In May a buyer faced no published prerequisite list.
15. The SMB Copilot Business seat held at $21.00 list and $18.00 promotional, but the promotion is a different one: the earlier window ended 30 June 2026 and a new window runs 1 July 2026 to 31 December 2026, first year only.
16. Microsoft renamed Microsoft 365 Copilot to Microsoft Copilot in August 2026, per the Credits Guide change log, so the November licensing text reads "the Microsoft Copilot license" where the July text read "the Microsoft 365 Copilot license".
17. The Credits Guide itself grew from 12 pages (July 2026) to 30 pages (November 2026), and its canonical PDF path changed from `Microsoft-Copilot-Credits-Guide.pdf` to `CopilotCreditsGuide.pdf`.
18. The published consumption order got looser, not tighter. See the section above.
19. The sentence "No Cowork entitlements are included with the Microsoft Copilot subscription", quotable from the July, August and September Credits Guide editions, is not present in the extractable text of the November 2026 edition. The fact still holds structurally (a Copilot USL is listed as a Cowork prerequisite and all Cowork usage bills in credits), but the quote is stale and must not be used.

---

## Not verified, and why

These are on the map as gaps, not as figures. An unpublished rate is a finding. An estimate dressed as a figure is the one thing that would break this repository.

| Claim | Why it is not in the model as a figure |
|---|---|
| Negotiated enterprise volume discounts on the $30.00 Copilot add-on (quoted elsewhere as 20% at 100+ seats, 30% at 300+, 40% at 1,000+) | Every reachable source is a reseller or partner blog, not a Microsoft page. Check your own EA or CSP contract rather than any list price. |
| The P3 tier table as it stood in May 2026 | The 9-tier table is identical in the July 2026 and November 2026 editions, but no May-dated edition was recovered, so the May tiers are inferred rather than read. Roughly 0.90. |
| The $200.00 per pack per month capacity-pack price as it stood in May 2026 | The 25,000-credit quantity is sourced to a Learn page dated 2026-04-29, which pre-dates the snapshot, but the dollar figure was only first-party confirmed on 22 July 2026. Roughly 0.93. |
| The Copilot Studio per-feature rate table as it stood in May 2026 | The earliest readable edition of the Learn billing-rates page carries `ms.date` 2026-06-11, after the snapshot. |
| The exact start and end dates of the SMB promotional window running in May 2026 | The $21.00 list and $18.00 promotional prices are solid for that date. The window itself comes from a partner table, not a Microsoft page. |
| Whether Agent P3 credits are drawn before overage billing | Verbatim on the Learn manage page in its July 2026 revision, absent from the 30 October 2026 revision. Treat as not confirmed at this date rather than as removed. |
| Per-task Copilot Credit figures for Cowork | The light, medium and heavy task figures sit in a rasterised graphic in the November 2026 Credits Guide, labelled "rough planning estimates", and are not extractable. Use `aka.ms/CopilotCreditPlanningModel` instead of quoting a number. |
| Any per-call or per-unit rate for the Work IQ Chat API or Context API | Microsoft publishes none. The illustrative per-query ranges in the June 2026 edition were removed in July and must not be cited. A third-party "$0.20 to $1.50 per call" figure appears on no Microsoft document. |
| Published rates for Copilot Managed Runtime, Advanced work in SharePoint, Advanced work in OneDrive, Copilot Code and Teams Phone Agent | They are named as usage-based-billing services and described in the guide, but no numeric credit rate was extractable for any of them. |
| Whether Cowork and Work IQ API spend can draw on capacity packs | The manage page puts packs first in the order; the capacity-packs page scopes pack credits to "Copilot Chat and SharePoint agent usage". The two pages do not resolve each other, and this was already unresolved in July 2026. |

---

Independent and vendor-neutral. Not affiliated with or endorsed by Microsoft. Figures quoted here are Microsoft's and are reproduced for reference with their sources; the licence on this repository covers the map, not its sources.
