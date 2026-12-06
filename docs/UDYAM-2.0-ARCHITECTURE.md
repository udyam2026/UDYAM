# UDYAM 2.0 — Product Architecture

## Product principle
One continuous business journey. A user's verified business context follows them across BUILD, EXPAND and INVEST. Users should not repeat onboarding, and pathway changes must be explainable and user-controlled.

## AI responsibilities
- **UDYAM AI** — first-contact voice experience, language selection, discovery, pathway classification and profile creation.
- **KUBER AI** — the business mentor for BUILD and EXPAND. It helps a founder develop and publish a business, then recommends EXPAND. It monitors business performance and identifies when investment preparation may be useful.
- **SETU AI** — investment guidance inside INVEST. It receives only the business and funding context relevant to the investment journey.
- **TEN SHARKS** — ten structured evaluation perspectives for a venture. Its output is decision support, not a promise of funding or a substitute for professional diligence.

## Journey rules
1. A user signs in before creating their single primary business profile.
2. UDYAM AI asks the preferred language first and supports all 22 Scheduled Indian languages as a product target. Actual speech recognition and speech synthesis coverage must be tested per provider and device.
3. The profile is updated as the user speaks. Confirmed facts are retained; uncertain facts remain explicitly unknown.
4. When a business is published, KUBER recommends moving from BUILD to EXPAND and carries the profile forward. The user confirms the transition.
5. KUBER monitors evidence such as revenue, growth, customer traction and stated funding need. It may recommend INVEST when the evidence supports the recommendation.
6. The INVEST recommendation is explainable and requires user confirmation. KUBER does not silently move the user or imply that funding is guaranteed.
7. KUBER remains responsible for BUILD and EXPAND. SETU handles investment-specific work in INVEST.

## Initial implementation sequence
1. Shared business-profile and journey domain model.
2. Explainable, deterministic pathway transition rules.
3. Authentication and durable profile storage.
4. UDYAM AI voice onboarding and profile updates.
5. KUBER business lifecycle intelligence.
6. SETU handoff and TEN SHARKS evaluation.
7. Multilingual speech, latency, interruption and reliability testing.

## Quality requirements
- No duplicate onboarding questions when the profile already contains the answer.
- No fabricated business metrics or market facts.
- Recommendations must expose the evidence and missing information behind them.
- AI output must never silently overwrite a user-confirmed profile fact.
- If a local model or speech service is unavailable, the UI must explain the issue and provide a clear retry path.
- The hackathon submission branch remains untouched; UDYAM 2.0 work happens on its own branch.
