import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  INITIAL_CERTIFICATIONS,
  INITIAL_EDUCATION,
  INITIAL_INTERNSHIPS,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SKILLS,
} from '../data/initialPortfolio';
import type {
  AchievementItem,
  CertificationItem,
  CourseItem,
  EducationItem,
  InternshipItem,
  PortfolioProfileData,
  ProjectItem,
  SkillCategoryItem,
} from '../types/portfolio';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  sanitizeExternalUrl,
} from './firebase';

function requireCurrentUid(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Administrator authentication is required.');
  }
  return uid;
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function assertMinLength(label: string, value: string, minLen: number): string {
  const trimmed = value.trim();
  if (trimmed.length < minLen) {
    throw new Error(`${label} must be at least ${minLen} characters.`);
  }
  return trimmed;
}

function cleanStringList(
  items: string[],
  minItems: number,
  maxItems: number,
  label: string,
  maxItemLen = 200,
): string[] {
  const cleaned = items
    .map((s) => s.trim().slice(0, maxItemLen))
    .filter(Boolean)
    .slice(0, maxItems);
  if (cleaned.length < minItems) {
    throw new Error(`Please provide at least ${minItems} item(s) for ${label}.`);
  }
  return cleaned;
}

function safeDocId(rawId?: string | null): string | null {
  if (!rawId) return null;
  const cleaned = rawId.trim();
  if (/^[a-zA-Z0-9_\-]{1,128}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export async function seedInitialPortfolioInFirestore(): Promise<void> {
  const uid = requireCurrentUid();
  const metaRef = doc(db, 'portfolio_meta', 'main');

  try {
    const existingMeta = await getDoc(metaRef);
    if (existingMeta.exists() && existingMeta.data()?.seeded === true) {
      return;
    }

    const batch = writeBatch(db);
    const ts = serverTimestamp();

    const {id: _profileId, ...profileFields} = INITIAL_PROFILE;
    batch.set(metaRef, {
      ...profileFields,
      seeded: true,
      authorUid: uid,
      createdAt: ts,
      updatedAt: ts,
    });

    for (const skill of INITIAL_SKILLS) {
      const {id, ...rest} = skill;
      batch.set(doc(db, 'skills', id), {
        ...rest,
        authorUid: uid,
        createdAt: ts,
        updatedAt: ts,
      });
    }

    for (const project of INITIAL_PROJECTS) {
      const {id, ...rest} = project;
      batch.set(doc(db, 'projects', id), {
        ...rest,
        authorUid: uid,
        createdAt: ts,
        updatedAt: ts,
      });
    }

    for (const internship of INITIAL_INTERNSHIPS) {
      const {id, ...rest} = internship;
      batch.set(doc(db, 'internships', id), {
        ...rest,
        authorUid: uid,
        createdAt: ts,
        updatedAt: ts,
      });
    }

    for (const cert of INITIAL_CERTIFICATIONS) {
      const {id, ...rest} = cert;
      batch.set(doc(db, 'certifications', id), {
        ...rest,
        authorUid: uid,
        createdAt: ts,
        updatedAt: ts,
      });
    }

    for (const edu of INITIAL_EDUCATION) {
      const {id, ...rest} = edu;
      batch.set(doc(db, 'education', id), {
        ...rest,
        authorUid: uid,
        createdAt: ts,
        updatedAt: ts,
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'portfolio_meta/main');
  }
}

export async function savePortfolioProfile(
  input: Omit<PortfolioProfileData, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingMeta?: PortfolioProfileData | null,
): Promise<void> {
  const uid = requireCurrentUid();
  const path = 'portfolio_meta/main';
  const ref = doc(db, 'portfolio_meta', 'main');

  const payload = {
    published: Boolean(input.published),
    seeded: true,
    fullName: clampString(assertMinLength('Full name', input.fullName, 2), 120),
    primaryRole: clampString(assertMinLength('Primary role', input.primaryRole, 2), 120),
    animatedRoles: cleanStringList(input.animatedRoles, 1, 10, 'Animated roles', 120),
    headlineBio: clampString(assertMinLength('Headline bio', input.headlineBio, 10), 600),
    location: clampString(assertMinLength('Location', input.location, 1), 120),
    availabilityLabel: clampString(
      assertMinLength('Availability label', input.availabilityLabel, 2),
      140,
    ),
    emailAddress: clampString(assertMinLength('Email address', input.emailAddress, 5), 160),
    githubUrl: clampString(sanitizeExternalUrl(input.githubUrl), 300),
    linkedinUrl: clampString(sanitizeExternalUrl(input.linkedinUrl), 300),
    resumeUrl: clampString(
      assertMinLength('Resume URL', sanitizeExternalUrl(input.resumeUrl) || '/resume.pdf', 1),
      500,
    ),
    heroImageUrl: clampString(
      assertMinLength(
        'Hero image URL',
        sanitizeExternalUrl(input.heroImageUrl) || INITIAL_PROFILE.heroImageUrl,
        1,
      ),
      500,
    ),
    aboutHeading: clampString(assertMinLength('About heading', input.aboutHeading, 5), 240),
    aboutParagraphs: cleanStringList(
      input.aboutParagraphs,
      1,
      6,
      'About paragraphs',
      600,
    ),
    interests: cleanStringList(input.interests, 1, 12, 'Interests', 120),
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        ...payload,
        authorUid: existingMeta?.authorUid || snap.data().authorUid || uid,
        createdAt: existingMeta?.createdAt || snap.data().createdAt,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...payload,
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

async function saveCollectionDoc(
  colName: string,
  validId: string | null,
  payload: Record<string, unknown>,
  existingAuthorUid?: string,
  existingCreatedAt?: unknown,
): Promise<string> {
  const uid = requireCurrentUid();
  const colRef = collection(db, colName);
  const docRef = validId ? doc(colRef, validId) : doc(colRef);
  const path = `${colName}/${docRef.id}`;

  try {
    if (validId) {
      if (existingAuthorUid && existingCreatedAt) {
        await updateDoc(docRef, {
          ...payload,
          authorUid: existingAuthorUid,
          createdAt: existingCreatedAt,
          updatedAt: serverTimestamp(),
        });
      } else {
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          await updateDoc(docRef, {
            ...payload,
            authorUid: data.authorUid || uid,
            createdAt: data.createdAt,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(docRef, {
            ...payload,
            authorUid: uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
    } else {
      await setDoc(docRef, {
        ...payload,
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docRef.id;
  } catch (error) {
    handleFirestoreError(
      error,
      validId ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

export async function upsertProject(
  existingId: string | null,
  input: Omit<ProjectItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: ProjectItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    title: clampString(assertMinLength('Project title', input.title, 2), 140),
    category: input.category,
    description: clampString(
      assertMinLength('Project description', input.description, 10),
      1200,
    ),
    problemStatement: clampString(
      assertMinLength('Problem statement', input.problemStatement, 10),
      800,
    ),
    contribution: clampString(
      assertMinLength('Contribution', input.contribution, 5),
      800,
    ),
    technologies: cleanStringList(input.technologies, 1, 15, 'Technologies', 80),
    imageUrl: clampString(sanitizeExternalUrl(input.imageUrl), 800),
    githubUrl: clampString(sanitizeExternalUrl(input.githubUrl), 500),
    liveDemoUrl: clampString(sanitizeExternalUrl(input.liveDemoUrl), 500),
    completionDate: clampString(
      assertMinLength('Completion date', input.completionDate, 2),
      60,
    ),
  };

  return saveCollectionDoc(
    'projects',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteProject(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid project ID.');
  try {
    await deleteDoc(doc(db, 'projects', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${validId}`);
  }
}

export async function upsertCertification(
  existingId: string | null,
  input: Omit<CertificationItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: CertificationItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    name: clampString(assertMinLength('Certification name', input.name, 2), 160),
    issuer: clampString(assertMinLength('Issuing organization', input.issuer, 2), 140),
    completionDate: clampString(
      assertMinLength('Completion date', input.completionDate, 2),
      60,
    ),
    assetUrl: clampString(sanitizeExternalUrl(input.assetUrl), 800),
    assetType: input.assetType,
    verificationUrl: clampString(sanitizeExternalUrl(input.verificationUrl), 500),
  };

  return saveCollectionDoc(
    'certifications',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteCertification(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid certification ID.');
  try {
    await deleteDoc(doc(db, 'certifications', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `certifications/${validId}`);
  }
}

export async function upsertCourse(
  existingId: string | null,
  input: Omit<CourseItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: CourseItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    name: clampString(assertMinLength('Course name', input.name, 2), 160),
    provider: clampString(assertMinLength('Provider', input.provider, 2), 140),
    completionDate: clampString(
      assertMinLength('Completion date', input.completionDate, 2),
      60,
    ),
    certificateUrl: clampString(sanitizeExternalUrl(input.certificateUrl), 500),
  };

  return saveCollectionDoc(
    'courses',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteCourse(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid course ID.');
  try {
    await deleteDoc(doc(db, 'courses', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `courses/${validId}`);
  }
}

export async function upsertInternship(
  existingId: string | null,
  input: Omit<InternshipItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: InternshipItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    role: clampString(assertMinLength('Role', input.role, 2), 120),
    organization: clampString(
      assertMinLength('Organization', input.organization, 2),
      140,
    ),
    period: clampString(assertMinLength('Period', input.period, 4), 100),
    type: clampString(assertMinLength('Type', input.type, 2), 60),
    summary: clampString(assertMinLength('Summary', input.summary, 10), 600),
    technologies: cleanStringList(input.technologies, 1, 15, 'Technologies', 80),
    highlights: cleanStringList(input.highlights, 1, 10, 'Highlights', 300),
    displayOrder: Math.max(0, Math.min(100, Number(input.displayOrder) || 0)),
  };

  return saveCollectionDoc(
    'internships',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteInternship(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid internship ID.');
  try {
    await deleteDoc(doc(db, 'internships', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `internships/${validId}`);
  }
}

export async function upsertAchievement(
  existingId: string | null,
  input: Omit<AchievementItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: AchievementItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    title: clampString(assertMinLength('Achievement title', input.title, 2), 160),
    issuer: clampString(assertMinLength('Issuer or event', input.issuer, 2), 140),
    date: clampString(assertMinLength('Date', input.date, 2), 60),
    description: clampString(
      assertMinLength('Description', input.description, 5),
      600,
    ),
  };

  return saveCollectionDoc(
    'achievements',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteAchievement(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid achievement ID.');
  try {
    await deleteDoc(doc(db, 'achievements', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `achievements/${validId}`);
  }
}

export async function upsertSkillCategory(
  existingId: string | null,
  input: Omit<SkillCategoryItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: SkillCategoryItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    category: input.category,
    summary: clampString(assertMinLength('Category summary', input.summary, 5), 240),
    items: cleanStringList(input.items, 1, 20, 'Skills', 100),
    displayOrder: Math.max(0, Math.min(100, Number(input.displayOrder) || 0)),
  };

  return saveCollectionDoc(
    'skills',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteSkillCategory(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid skill category ID.');
  try {
    await deleteDoc(doc(db, 'skills', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `skills/${validId}`);
  }
}

export async function upsertEducation(
  existingId: string | null,
  input: Omit<EducationItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>,
  existingRecord?: EducationItem | null,
): Promise<string> {
  const validId = safeDocId(existingId);

  const payload = {
    published: Boolean(input.published),
    degree: clampString(assertMinLength('Degree', input.degree, 2), 140),
    specialization: clampString(
      assertMinLength('Specialization', input.specialization, 2),
      160,
    ),
    institution: clampString(
      assertMinLength('Institution', input.institution, 2),
      160,
    ),
    location: clampString(assertMinLength('Location', input.location, 2), 120),
    expectedGraduation: clampString(
      assertMinLength('Expected graduation', input.expectedGraduation, 2),
      80,
    ),
    coursework: cleanStringList(input.coursework, 1, 15, 'Coursework', 120),
  };

  return saveCollectionDoc(
    'education',
    validId,
    payload,
    existingRecord?.authorUid,
    existingRecord?.createdAt,
  );
}

export async function deleteEducation(id: string): Promise<void> {
  requireCurrentUid();
  const validId = safeDocId(id);
  if (!validId) throw new Error('Invalid education ID.');
  try {
    await deleteDoc(doc(db, 'education', validId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `education/${validId}`);
  }
}
