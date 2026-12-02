/**
 * Adversarial Security Rules Specification Tests (Phase 0 TDD)
 * Documents expected ALLOW / PERMISSION_DENIED outcomes for firestore.rules.
 */
export interface SecurityTestCase {
  id: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  actor: 'anonymous' | 'non-admin' | 'unverified-admin' | 'verified-admin';
  expected: 'ALLOW' | 'PERMISSION_DENIED';
  rationale: string;
}

export const SECURITY_TEST_MATRIX: SecurityTestCase[] = [
  {
    id: 'anon-list-published-projects',
    operation: 'list',
    path: '/projects',
    actor: 'anonymous',
    expected: 'ALLOW',
    rationale: 'Public visitors can list documents when querying published == true.',
  },
  {
    id: 'anon-create-project',
    operation: 'create',
    path: '/projects/proj-1',
    actor: 'anonymous',
    expected: 'PERMISSION_DENIED',
    rationale: 'Public visitors cannot create content.',
  },
  {
    id: 'non-admin-create-project',
    operation: 'create',
    path: '/projects/proj-1',
    actor: 'non-admin',
    expected: 'PERMISSION_DENIED',
    rationale: 'Signed-in non-admin users cannot mutate portfolio content.',
  },
  {
    id: 'unverified-admin-write',
    operation: 'create',
    path: '/projects/proj-1',
    actor: 'unverified-admin',
    expected: 'PERMISSION_DENIED',
    rationale: 'Email verification is strictly required before admin privilege applies.',
  },
  {
    id: 'self-admin-escalation',
    operation: 'create',
    path: '/admins/attacker-uid',
    actor: 'non-admin',
    expected: 'PERMISSION_DENIED',
    rationale: 'Admin collection is locked against client-side writes.',
  },
  {
    id: 'verified-admin-create-project',
    operation: 'create',
    path: '/projects/proj-1',
    actor: 'verified-admin',
    expected: 'ALLOW',
    rationale: 'Verified admin writing valid schema with server timestamp succeeds.',
  },
  {
    id: 'verified-admin-delete-cert',
    operation: 'delete',
    path: '/certifications/cert-1',
    actor: 'verified-admin',
    expected: 'ALLOW',
    rationale: 'Verified admin can delete certification documents.',
  },
];
