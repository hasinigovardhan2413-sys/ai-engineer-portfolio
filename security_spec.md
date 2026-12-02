# Security Specification & Payload TDD

## 1. Data Invariants
1. **Default-Deny Baseline**: Every Firestore path not explicitly matched is denied (`allow read, write: if false`).
2. **Admin-Only Writes**: Only the verified administrator (`request.auth.token.email_verified == true` and verified admin identity) can create, update, or delete any portfolio document (`portfolio_meta`, `skills`, `projects`, `internships`, `certifications`, `courses`, `achievements`, `education`).
3. **Published Public Reads**: Unauthenticated public visitors can only `get` or `list` documents where `published == true`. Draft/unpublished records remain invisible to public visitors.
4. **No Self-Privilege Escalation**: Users cannot write to `/admins/{userId}` from client SDKs, preventing any non-admin from granting themselves admin access.
5. **Immutable Provenance & Server Timestamps**: Every document write requires `authorUid == request.auth.uid`, `createdAt == request.time` on creation, and `createdAt == existing().createdAt && updatedAt == request.time` on updates.
6. **Strict Schema & Bounds**: Every create validates exact required and allowed keys (`hasAll` + `hasOnly`), string length bounds, enum constraints, and bounded list sizes (`<= 15`). Updates require `isValid[Entity]` and strict `affectedKeys().hasOnly(...)`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Create**: Anonymous caller attempts `create` on `/projects/p1`.
2. **Non-Admin Authenticated Create**: Signed-in Google user with a different email attempts `create` on `/projects/p1`.
3. **Unverified Admin Email Spoof**: Signed-in user with admin email but `email_verified: false` attempts `write` on `/projects/p1`.
4. **Self-Promotion to Admin**: Signed-in user attempts `set` on `/admins/{uid}`.
5. **Shadow Field Injection**: Admin sends `{ ...validProject, isFeaturedHack: true }` on `create`.
6. **Client Timestamp Forgery**: Admin sends `createdAt: Timestamp(2020-01-01)` instead of server `request.time`.
7. **Immutable Field Tampering**: Admin attempts `update` modifying `createdAt` or `authorUid`.
8. **Oversized ID Poisoning**: Admin attempts `create` at `/projects/aaaa...` (>128 chars or invalid chars `$`).
9. **Denial-of-Wallet Oversized String**: Admin sends `description` > 1200 chars on `/projects/p1`.
10. **Unbounded Array Injection**: Admin sends `technologies` list with 25 items (>15 max).
11. **Invalid Category Enum**: Admin sends `category: "InvalidType"` on `/skills/s1`.
12. **Unpublished Data Scraping**: Unauthenticated visitor queries `/projects` without `published == true` filter.
