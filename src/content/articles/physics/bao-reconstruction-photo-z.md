---
id: article-bao-reconstruction-photo-z
slug: bao-reconstruction-photo-z
title: When Does Standard BAO Reconstruction Still Work With Photometric Redshifts?
summary: A companion note to our Physical Review D submission (arXiv:2612.01072) on transverse BAO reconstruction, covariance cross-checks, and SPHEREx sample-selection limits.
status: published
publishedAt: 2026-12-01
updatedAt: 2026-12-01
relatedIds:
  - publication-bao-reconstruction-photo-z
externalLinks:
  - label: Academic project
    url: /academic/#arizona-bao
category: physics
tags:
  - cosmology
  - BAO
  - photometric redshifts
  - SPHEREx
abstract: Photometric redshifts blur galaxy positions along the line of sight, raising the question of whether standard BAO reconstruction still helps. In Wu, Paillas, & Eifler (2026, arXiv:2612.01072), we develop transverse reconstruction tools in photo-bao, remove a sixfold pipeline bias across a 250-cell covariance check, and map the redshift-error and shot-noise boundaries where reconstruction improves BAO distance constraints.
readingMinutes: 4
citations:
  - label: "Preprint on arXiv (arXiv:2612.01072)"
    url: https://arxiv.org/abs/2612.01072
  - label: Publication summary
    url: /academic/publications/bao-reconstruction-photo-z/
disclosures:
  - This note summarizes our submitted manuscript (Wu, T., Paillas, E., & Eifler, T., 2026, submitted to Physical Review D); see arXiv:2612.01072 for the complete analysis, figures, and technical details.
draft: false
---

Baryon acoustic oscillation (BAO) reconstruction sharpens the acoustic peak in galaxy clustering by estimating large-scale gravitational displacements and shifting galaxies back toward their earlier positions. In spectroscopic surveys, three-dimensional galaxy positions are measured accurately enough to reconstruct those displacements directly.

When redshifts are photometric rather than spectroscopic, radial position uncertainty smears clustering along the line of sight. That radial smearing weakens the signal available for estimating the displacement field and alters the noise balance of reconstruction. Our recent paper, *BAO Reconstruction in the Presence of Photometric Redshift Uncertainty* (Wu, Paillas, & Eifler, 2026; submitted to *Physical Review D*, [arXiv:2612.01072](https://arxiv.org/abs/2612.01072)), tests where standard reconstruction remains beneficial for photometric samples such as SPHEREx.

## Transverse reconstruction in `photo-bao`

To run controlled tests across photometric-redshift regimes without departing from community conventions, I developed `photo-bao`, a Python package for transverse BAO reconstruction on photometric galaxy samples that mirrors the `pyrecon` interface. Mirroring a standard interface makes it straightforward to integrate photometric tests into existing clustering pipelines, and the package is now being tested for SPHEREx at low redshift.

## Catching a sixfold pipeline bias with covariance cross-checks

Validating reconstruction gains requires verifying that any improvement in constraining power does not come at the cost of shifted distance estimates. By cross-validating two covariance estimators across a 250-cell sensitivity grid, we identified and corrected a systematic bias in the BAO analysis pipeline, reducing the bias by a factor of six.

With the corrected pipeline, standard reconstruction increased the 2D BAO figure of merit by 26–271% while recovering the input distances within 1.3σ.

## Where standard reconstruction helps

Rather than treating photometric BAO reconstruction as universally helpful or universally ineffective, the analysis maps out its practical operating range:

- **Redshift uncertainty:** standard reconstruction remains effective when the photometric-redshift scatter satisfies `σz/(1 + z) ≲ 0.003`.
- **Sample density:** shot noise must stay below roughly `2.5×` the BAO-scale clustering power.

These boundaries give concrete guidance for SPHEREx sample selection, showing which low-redshift, high-precision galaxy subsamples stand to gain the most from reconstruction and where shot noise or radial smearing erodes the displacement estimate.
