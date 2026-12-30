import test from 'node:test';
import assert from 'node:assert/strict';
import {
  approveAndSendApplication,
  buildEmptyState,
  buildExportPayload,
  computeApplicationCounts,
  createApplicationFromJob,
  filterApplications,
  getNextGuidedStep,
  isProfileComplete,
} from './swiftApplyLogic';
import { createSeedState, SEED_JOBS } from '../data/seedData';

test('computeApplicationCounts totals every status accurately', () => {
  const state = createSeedState();
  const counts = computeApplicationCounts(state.applications);
  assert.equal(counts.all, 6);
  assert.equal(counts.queued, 1);
  assert.equal(counts.awaiting_review, 1);
  assert.equal(counts.sent, 1);
  assert.equal(counts.viewed, 1);
  assert.equal(counts.interview, 1);
  assert.equal(counts.rejected, 1);
});

test('filterApplications filters by status tab and search query', () => {
  const state = createSeedState();
  const interviews = filterApplications(state.applications, 'interview', '');
  assert.equal(interviews.length, 1);
  assert.equal(interviews[0].company, 'Northgate Community Health');

  const remoteSearch = filterApplications(state.applications, 'all', 'harborline');
  assert.equal(remoteSearch.length, 1);
  assert.equal(remoteSearch[0].status, 'viewed');

  const noMatch = filterApplications(state.applications, 'rejected', 'nonexistent');
  assert.equal(noMatch.length, 0);
});

test('getNextGuidedStep follows Onboarding -> Profile -> Find Jobs -> Review -> Track', () => {
  const fresh = buildEmptyState();
  assert.equal(getNextGuidedStep(fresh).id, 'onboarding');

  const afterOnboarding = {
    ...fresh,
    progress: { ...fresh.progress, onboardingComplete: true },
  };
  assert.equal(getNextGuidedStep(afterOnboarding).id, 'profile');

  const afterProfile = {
    ...afterOnboarding,
    profile: {
      ...afterOnboarding.profile,
      fullName: 'Maya Lin',
      email: 'maya@example.com',
      targetRole: 'Office Coordinator',
      summary: 'Organized and friendly coordinator.',
    },
  };
  assert.equal(isProfileComplete(afterProfile.profile), true);
  assert.equal(getNextGuidedStep(afterProfile).id, 'find_jobs');

  const afterJobs = {
    ...afterProfile,
    progress: { ...afterProfile.progress, jobsExplored: true },
  };
  assert.equal(getNextGuidedStep(afterJobs).id, 'review');

  const queuedApp = createApplicationFromJob(
    SEED_JOBS[0],
    afterJobs.profile,
    true,
    '2026-12-29T10:00:00.000Z'
  );
  assert.equal(queuedApp.status, 'awaiting_review');
  const sentApp = approveAndSendApplication(
    queuedApp,
    'Final Resume Copy',
    'Final Cover Letter Copy',
    '2026-12-29T12:00:00.000Z'
  );
  assert.equal(sentApp.status, 'sent');
  assert.equal(sentApp.sentSnapshot?.resumeText, 'Final Resume Copy');
  assert.equal(sentApp.sentSnapshot?.coverLetterText, 'Final Cover Letter Copy');

  const afterReview = {
    ...afterJobs,
    applications: [sentApp],
  };
  assert.equal(getNextGuidedStep(afterReview).id, 'track');

  const allDone = {
    ...afterReview,
    progress: { ...afterReview.progress, trackVisited: true },
  };
  assert.equal(getNextGuidedStep(allDone).id, 'complete');
});

test('createApplicationFromJob respects approvalMode toggle', () => {
  const state = createSeedState();
  const withApproval = createApplicationFromJob(
    SEED_JOBS[0],
    state.profile,
    true,
    '2026-12-29T09:00:00.000Z'
  );
  assert.equal(withApproval.status, 'awaiting_review');
  assert.equal(withApproval.sentSnapshot, null);

  const withoutApproval = createApplicationFromJob(
    SEED_JOBS[1],
    state.profile,
    false,
    '2026-12-29T09:00:00.000Z'
  );
  assert.equal(withoutApproval.status, 'queued');
  assert.equal(withoutApproval.sentSnapshot, null);
});

test('buildExportPayload creates clean versioned JSON export', () => {
  const state = createSeedState();
  const payload = buildExportPayload(state, '2026-12-29T16:00:00.000Z');
  assert.equal(payload.application, 'Swift Apply');
  assert.equal(payload.schemaVersion, 1);
  assert.equal(payload.exportedAt, '2026-12-29T16:00:00.000Z');
  assert.equal(payload.applications.length, 6);
  assert.equal(payload.profile.fullName, 'Clara Bennett');
});
