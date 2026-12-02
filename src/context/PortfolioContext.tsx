import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  type User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import {
  INITIAL_ACHIEVEMENTS,
  INITIAL_CERTIFICATIONS,
  INITIAL_COURSES,
  INITIAL_EDUCATION,
  INITIAL_INTERNSHIPS,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SKILLS,
} from '../data/initialPortfolio';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isAuthorizedAdmin,
  testFirestoreConnection,
} from '../lib/firebase';
import {seedInitialPortfolioInFirestore} from '../lib/portfolioService';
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

interface PortfolioContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  authError: string | null;
  signInAsAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  firestoreConnected: boolean;
  isSeeded: boolean;
  dataLoading: boolean;
  seeding: boolean;
  triggerSeed: () => Promise<void>;
  profile: PortfolioProfileData;
  skills: SkillCategoryItem[];
  projects: ProjectItem[];
  internships: InternshipItem[];
  certifications: CertificationItem[];
  courses: CourseItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({children}: {children: ReactNode}) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [firestoreConnected, setFirestoreConnected] = useState(true);

  const [metaDocs, setMetaDocs] = useState<PortfolioProfileData[]>([]);
  const [skillDocs, setSkillDocs] = useState<SkillCategoryItem[]>([]);
  const [projectDocs, setProjectDocs] = useState<ProjectItem[]>([]);
  const [internshipDocs, setInternshipDocs] = useState<InternshipItem[]>([]);
  const [certificationDocs, setCertificationDocs] = useState<CertificationItem[]>([]);
  const [courseDocs, setCourseDocs] = useState<CourseItem[]>([]);
  const [achievementDocs, setAchievementDocs] = useState<AchievementItem[]>([]);
  const [educationDocs, setEducationDocs] = useState<EducationItem[]>([]);

  const [metaLoaded, setMetaLoaded] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const isAdmin = isAuthorizedAdmin(user);

  useEffect(() => {
    testFirestoreConnection().then((res) => {
      setFirestoreConnected(res.ok);
    });
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady) return;

    const makeRef = (colName: string) =>
      isAdmin
        ? collection(db, colName)
        : query(collection(db, colName), where('published', '==', true));

    const captureSnapshotError = (colName: string) => (err: unknown) => {
      try {
        handleFirestoreError(err, OperationType.LIST, colName);
      } catch {
        setMetaLoaded(true);
        setFirestoreConnected(false);
      }
    };

    const unsubs = [
      onSnapshot(
        makeRef('portfolio_meta'),
        (snap) => {
          setMetaDocs(
            snap.docs.map((d) => ({
              ...(d.data() as Omit<PortfolioProfileData, 'id'>),
              id: d.id,
            })),
          );
          setMetaLoaded(true);
        },
        captureSnapshotError('portfolio_meta'),
      ),
      onSnapshot(
        makeRef('skills'),
        (snap) => {
          const list = snap.docs.map((d) => ({
            ...(d.data() as Omit<SkillCategoryItem, 'id'>),
            id: d.id,
          }));
          list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
          setSkillDocs(list);
        },
        captureSnapshotError('skills'),
      ),
      onSnapshot(
        makeRef('projects'),
        (snap) => {
          const list = snap.docs.map((d) => ({
            ...(d.data() as Omit<ProjectItem, 'id'>),
            id: d.id,
          }));
          list.sort((a, b) =>
            String(b.completionDate || '').localeCompare(
              String(a.completionDate || ''),
            ),
          );
          setProjectDocs(list);
        },
        captureSnapshotError('projects'),
      ),
      onSnapshot(
        makeRef('internships'),
        (snap) => {
          const list = snap.docs.map((d) => ({
            ...(d.data() as Omit<InternshipItem, 'id'>),
            id: d.id,
          }));
          list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
          setInternshipDocs(list);
        },
        captureSnapshotError('internships'),
      ),
      onSnapshot(
        makeRef('certifications'),
        (snap) => {
          setCertificationDocs(
            snap.docs.map((d) => ({
              ...(d.data() as Omit<CertificationItem, 'id'>),
              id: d.id,
            })),
          );
        },
        captureSnapshotError('certifications'),
      ),
      onSnapshot(
        makeRef('courses'),
        (snap) => {
          setCourseDocs(
            snap.docs.map((d) => ({
              ...(d.data() as Omit<CourseItem, 'id'>),
              id: d.id,
            })),
          );
        },
        captureSnapshotError('courses'),
      ),
      onSnapshot(
        makeRef('achievements'),
        (snap) => {
          setAchievementDocs(
            snap.docs.map((d) => ({
              ...(d.data() as Omit<AchievementItem, 'id'>),
              id: d.id,
            })),
          );
        },
        captureSnapshotError('achievements'),
      ),
      onSnapshot(
        makeRef('education'),
        (snap) => {
          setEducationDocs(
            snap.docs.map((d) => ({
              ...(d.data() as Omit<EducationItem, 'id'>),
              id: d.id,
            })),
          );
        },
        captureSnapshotError('education'),
      ),
    ];

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [authReady, isAdmin]);

  const mainMeta = metaDocs.find((m) => m.id === 'main') ?? metaDocs[0] ?? null;
  const isSeeded = Boolean(mainMeta?.seeded);

  // Automatically initialize Firestore with BHAGYA's starter content on first admin sign-in
  useEffect(() => {
    if (!authReady || !isAdmin || !metaLoaded || isSeeded || seeding) {
      return;
    }
    setSeeding(true);
    seedInitialPortfolioInFirestore()
      .catch((err) => {
        console.error('Auto-seeding error:', err);
      })
      .finally(() => {
        setSeeding(false);
      });
  }, [authReady, isAdmin, metaLoaded, isSeeded, seeding]);

  const signInAsAdmin = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Sign-in failed.';
      setAuthError(msg);
    }
  };

  const signOutAdmin = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const triggerSeed = async () => {
    setSeeding(true);
    try {
      await seedInitialPortfolioInFirestore();
    } finally {
      setSeeding(false);
    }
  };

  const resolvedProfile = useMemo<PortfolioProfileData>(() => {
    const base = isSeeded && mainMeta ? mainMeta : INITIAL_PROFILE;
    return {
      ...base,
      location:
        !base.location || base.location === '[City, Country]'
          ? INITIAL_PROFILE.location
          : base.location,
      githubUrl:
        base.githubUrl === 'https://github.com'
          ? INITIAL_PROFILE.githubUrl
          : base.githubUrl,
      linkedinUrl:
        base.linkedinUrl === 'https://www.linkedin.com'
          ? INITIAL_PROFILE.linkedinUrl
          : base.linkedinUrl,
    };
  }, [isSeeded, mainMeta]);

  const resolvedEducation = useMemo<EducationItem[]>(() => {
    const list = isSeeded ? educationDocs : INITIAL_EDUCATION;
    return list.map((edu) => ({
      ...edu,
      institution:
        !edu.institution || edu.institution === '[Your University / College Name]'
          ? INITIAL_EDUCATION[0].institution
          : edu.institution,
      location:
        !edu.location || edu.location === '[City, State]'
          ? INITIAL_EDUCATION[0].location
          : edu.location,
    }));
  }, [isSeeded, educationDocs]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      authReady,
      user,
      isAdmin,
      authError,
      signInAsAdmin,
      signOutAdmin,
      firestoreConnected,
      isSeeded,
      dataLoading: !metaLoaded,
      seeding,
      triggerSeed,
      profile: resolvedProfile,
      skills: isSeeded ? skillDocs : INITIAL_SKILLS,
      projects: isSeeded ? projectDocs : INITIAL_PROJECTS,
      internships: isSeeded ? internshipDocs : INITIAL_INTERNSHIPS,
      certifications: isSeeded ? certificationDocs : INITIAL_CERTIFICATIONS,
      courses: isSeeded ? courseDocs : INITIAL_COURSES,
      achievements: isSeeded ? achievementDocs : INITIAL_ACHIEVEMENTS,
      education: resolvedEducation,
    }),
    [
      authReady,
      user,
      isAdmin,
      authError,
      firestoreConnected,
      isSeeded,
      metaLoaded,
      seeding,
      resolvedProfile,
      skillDocs,
      projectDocs,
      internshipDocs,
      certificationDocs,
      courseDocs,
      achievementDocs,
      resolvedEducation,
    ],
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider.');
  }
  return ctx;
}
