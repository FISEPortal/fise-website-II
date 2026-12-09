---
title: Before You Train AI on Health Data, Verify the Permission
description: Companies that buy health data or license healthcare AI models should look closely at what they're getting. Some of the lessons are already playing out in court.
image: /images/articles/health-data-liabilities-share.png
redirect_from:
  - /articles/when-you-buy-health-data-you-buy-its-liabilities/
---

<figure class="lead-image"><img src="/images/articles/health-data-liabilities.jpg" width="766" height="962" alt="Data buyers and AI licensees beware. Genetic data changed hands. Now the buyer is being sued, and one complaint named a licensee. ConsentAuth by FISE Technologies."></figure>

Companies that buy health data or license healthcare AI models should look closely at what they're getting. Some of the lessons are already playing out in court.

## The 23andMe warning

In 2025, 27 states and the District of Columbia went to court to block 23andMe from selling customers' genetic data without their express, informed consent. To win the sale, the buyer had to agree that customers could permanently delete their data at any time.

The message was clear. Genetic data doesn't lose its privacy protections when it changes owners. If anything, the privacy risk goes up when data changes hands, because the sale itself draws more scrutiny.

## Tempus AI is now being sued over data it acquired

Tempus AI bought Ambry Genetics, and patients' genetic data came with the deal. Tempus didn't collect that data. It acquired it.

The people suing are patients who gave their genetic information to Ambry for testing, including hereditary cancer testing. One complaint says the acquisition added about 3 million genomic sequences from those patients to Tempus's data.

Class actions filed this year claim that Tempus then used the data to train AI models and licensed it to clients in deals totaling $1.1 billion, without patients' knowledge or written consent. The acquisition agreement allegedly stated that no additional notice or consent was required.

Tempus now faces claims under genetic and health privacy laws in Illinois, California, Oregon, New Hampshire, and New York. The company that received the data and then trained on it is the one being sued.

The lawsuits allege that Tempus received the data, trained its AI on it, then licensed it, and that permissions were missing both for the data transfer and for the AI training. For Tempus, the permission risk showed up threefold: first as the buyer, then as the AI trainer, and finally as the data licensor.

<figure class="flow" aria-labelledby="flow-title">
  <p class="flow-title" id="flow-title">Missing verifiable permissions for steps 2, 3, and 4</p>
  <ol>
    <li class="s1">
      <span class="step">1 · Collected</span>
      <span class="who">Ambry Genetics</span>
      <p class="what">Patients' genetic data is collected for testing.</p>
      <span class="perm ok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Permission for testing only</span>
    </li>
    <li class="s2">
      <span class="step">2 · Acquired</span>
      <span class="who">Tempus AI</span>
      <p class="what">Buys Ambry. The complaint says Tempus required Ambry to hand over the data.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span><span class="nowrap">No authorization</span> <span class="nowrap">per complaint</span></span></span>
    </li>
    <li class="s3">
      <span class="step">3 · Trained</span>
      <span class="who">AI models</span>
      <p class="what">The data is used to train AI models.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span><span class="nowrap">No authorization</span> <span class="nowrap">per complaint</span></span></span>
    </li>
    <li class="s4">
      <span class="step">4 · Licensed</span>
      <span class="who">70+ partners, including AstraZeneca</span>
      <p class="what">The data is licensed in deals totaling $1.1 billion.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span><span class="nowrap">No authorization</span> <span class="nowrap">per complaint</span></span></span>
    </li>
  </ol>
  <p class="flow-note">Steps 2 to 4 are based on allegations in pending class actions.</p>
</figure>

## The liability can keep moving downstream

The exposure may not stop with Tempus. AstraZeneca licensed the data from Tempus and was also named in a complaint, *Barone v. Tempus AI*, which alleges it aided and abetted the disclosures. According to the complaint, an April 2025 agreement, signed soon after Tempus closed the Ambry deal, gave AstraZeneca access to more than 300 petabytes of data, including Ambry's, to build an AI model. The complaint says AstraZeneca paid a significant share of the computing costs to train that model, received a copy of it, and knew or should have known that genetic data on that scale required each person's authorization. Tempus has allegedly licensed the data to more than 70 pharmaceutical and biotech partners.

## Data moves, but permission is often absent

This is how health data moves today. It changes hands from company to company, and the permission often stays behind with the original collector, if there were adequate permissions in the first place. Once you train an AI model on data you received, every missing permission becomes your exposure and your responsibility, first from having received the data and then from training on it.

If you plan to buy or sell health data, or license healthcare AI models, ask yourself one question: how will you show you have permission for each dataset and use, such as AI training or research?

## Verifiable permission before AI training

ConsentAuth records verifiable permission per record and per dataset, from onboarding to data share, before it goes into AI training or research. That way, permission travels with the data for each transfer and use, so you and your partners can show where each permission came from.

## Sources

1. [Dozens of states sue to block the sale of 23andMe data](https://www.npr.org/2025/06/10/nx-s1-5429041/23andme-states-lawsuit-genetic-data), NPR, June 10, 2025.
2. [Attorney General Bailey Secures Privacy Protections In Sale Of 23andMe To Nonprofit Entity](https://ago.mo.gov/attorney-general-bailey-secures-privacy-protections-in-sale-of-23andme-to-nonprofit-entity/), Missouri Attorney General, July 2, 2025.
3. [Healthcare AI Firm Sued Over Alleged Unlawful Disclosures of Genetic Data](https://www.hipaajournal.com/tempus-ai-class-action-alawsuit-genetic-data-disclosures/), The HIPAA Journal, April 23, 2026.
4. [AI Company’s Acquisition of Genetic Testing Firm Sparks Landmark Privacy Lawsuit – What Employers and MedTech Should Know](https://www.jdsupra.com/legalnews/ai-company-s-acquisition-of-genetic-3569094/), Fisher Phillips on JD Supra, April 22, 2026.
5. [Recent Class Actions Expose Data Privacy Risk in Acquisitions in Healthcare and Healthcare AI](https://www.proskauer.com/blog/recent-class-actions-expose-data-privacy-risk-in-acquisitions-in-healthcare-and-healthcare-ai), Proskauer, July 16, 2026.
6. *Barone v. Tempus AI, Inc.*, No. 1:26-cv-03516 (N.D. Ill., complaint filed March 30, 2026).
{: .sources}
