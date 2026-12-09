---
title: When You Buy Health Data, You Buy Its Liabilities
description: Companies that buy health data or license healthcare AI models should look closely at what they're getting. Some of the lessons are already playing out in court.
image: /images/articles/health-data-liabilities.jpg
---

<figure class="lead-image"><img src="/images/articles/health-data-liabilities.jpg" width="766" height="962" alt="Data buyers and AI licensees beware. Genetic data changed hands. Now the buyer is being sued, and one complaint named a licensee. ConsentAuth by FISE Technologies."></figure>

Companies that buy health data or license healthcare AI models should look closely at what they're getting. Some of the lessons are already playing out in court.

## The 23andMe warning

In 2025, 27 states and the District of Columbia went to court to block 23andMe from selling customers' genetic data without their express, informed consent. To win the sale, the buyer had to agree that customers could permanently delete their data at any time.

The message was clear. Genetic data doesn't lose its privacy protections when it changes owners. If anything, the privacy risk goes up when data changes hands, because the sale itself draws more scrutiny.

## Tempus AI is now being sued over data it acquired

Tempus AI bought Ambry Genetics, and patients' genetic data came with the deal. Tempus didn't collect that data. It acquired it.

Class actions filed this year claim that Tempus then used the data to train AI models and licensed it to clients in deals totaling $1.1 billion, without patients' knowledge or written consent. The acquisition agreement allegedly stated that no additional notice or consent was required.

Tempus now faces claims under genetic and health privacy laws in Illinois, California, Oregon, New Hampshire, and New York. The company that received the data and then trained on it is the one being sued.

Tempus received the data, trained its AI on it, then turned around to sell it. Permissions were missing both for the data transfer and for the AI training. For Tempus, the permission risk showed up threefold: first as the buyer, then as the AI trainer, and finally as the data licensor.

<figure class="flow" aria-labelledby="flow-title">
  <p class="flow-title" id="flow-title">Missing verifiable permissions for steps 2, 3, and 4</p>
  <ol>
    <li class="s1">
      <span class="step">1 · Collected</span>
      <span class="who">Ambry Genetics</span>
      <p class="what">Patients' genetic data is collected for testing.</p>
      <span class="perm ok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Permission given to the collector</span>
    </li>
    <li class="s2">
      <span class="step">2 · Acquired</span>
      <span class="who">Tempus AI</span>
      <p class="what">Buys Ambry. The data comes with the deal.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Notice or consent not verifiable</span>
    </li>
    <li class="s3">
      <span class="step">3 · Trained</span>
      <span class="who">AI models</span>
      <p class="what">The data is used to train AI models.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Permission for AI training not verifiable</span>
    </li>
    <li class="s4">
      <span class="step">4 · Licensed</span>
      <span class="who">70+ partners, including AstraZeneca</span>
      <p class="what">The data is licensed in deals totaling $1.1 billion.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Permission for licensing not verifiable</span>
    </li>
  </ol>
  <p class="flow-note">Steps 2 to 4 are based on allegations in pending class actions.</p>
</figure>

## The liability can keep moving downstream

The exposure may not stop with Tempus. AstraZeneca licensed the data from Tempus and was also named in the complaint, which alleges it aided and abetted the disclosures. Tempus has allegedly licensed the data to more than 70 pharmaceutical and biotech partners.

## Data moves, but permission is often absent

This is how health data moves today. It changes hands from company to company, and the permission often stays behind with the original collector, if there were adequate permissions in the first place. Once you train an AI model on data you received, every missing permission becomes your exposure and your responsibility, first from having received the data and then from training on it.

If you plan to buy or sell health data, or license healthcare AI models, ask yourself one question: how will you prove you have permission for each dataset and use, such as AI training or research?

## Verifiable permission before AI training

ConsentAuth gives health tech companies verifiable permission per record and per dataset, from onboarding to data share, before it goes into AI training or research. That way, permission travels with the data for each transfer and use, which greatly reduces the data liability for you and your partners.
