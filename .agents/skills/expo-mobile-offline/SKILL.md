---
name: attimo-expo-mobile-offline
description: >-
  Expo mobile offline progress, outbox, resumable photo upload — the kernel
  field-capture shell for any industry's site/venue evidence. Use for C-P2 mobile
  after multipart-resume spike passes.
---

# Expo mobile offline

## Layer
Kernel — offline outbox + resumable upload is the shared field-capture shell; construction site crews
are today's actor but a TA craft crew or an events load-in crew hit the same offline path.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §4 (M0 intake, EvidenceArtifact) ·
Bible F10, L45 mobile, mobile spike §21.1 · Actor: field-mobile

## Loop position
Feeds S0 Observe as field-captured `EvidenceArtifact`s (photos, progress notes) via the same
presign/quarantine pipeline as `documents-quarantine`; outbox mutations queue until sync, never
bypassing HITL Confirm on the server.

## Do
- Idempotent `clientMutationId`; server-wins conflict UX.
- Resumable multipart with persisted etags/checksum; honest photo states (uploading/queued/failed,
  never a fake "done").
- Package filter scoped to the field actor's engagement — a construction trade package, a turnaround
  vendor job package, or an events crew package are the same filter shape.

## Any-industry / generic_process@0
A TA craft supervisor logging unit progress offline and a construction foreman logging trade progress
both write through identical outbox/resume mechanics; the only difference is which WBS package their
engagement scopes them to.

## Do not
- Claim WatermelonDB = resumable transport.
- Ship without spike evidence (`evidence-spike` gate) — the multipart-resume spike must pass first.
