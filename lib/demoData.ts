import type {
  Batch,
  DashboardSnapshot,
  Question,
  Student,
  Submission,
  TestRecord,
  Workspace,
} from "@/types";

export const DEMO_WORKSPACE: Workspace = {
  id: "demo-workspace-1",
  owner_id: "demo-owner",
  name: "Apex Coaching Classes",
  mode: "institute",
  logo_url: null,
  created_at: "2026-12-01T08:00:00.000Z",
};

export const DEMO_BATCHES: Batch[] = [
  {
    id: "demo-batch-10a",
    workspace_id: "demo-workspace-1",
    name: "Class 10 - Batch A",
    subject: "Mathematics",
    grade_level: "Class 10",
    created_at: "2026-12-02T09:00:00.000Z",
  },
];

export const DEMO_STUDENTS: Student[] = [
  {
    id: "demo-s1",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    name: "Aarav Sharma",
    roll_no: "10A-01",
    parent_whatsapp: "919876543210",
    created_at: "2026-12-02T10:00:00.000Z",
  },
  {
    id: "demo-s2",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    name: "Diya Patel",
    roll_no: "10A-02",
    parent_whatsapp: "919876543211",
    created_at: "2026-12-02T10:05:00.000Z",
  },
  {
    id: "demo-s3",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    name: "Kabir Verma",
    roll_no: "10A-03",
    parent_whatsapp: "919876543212",
    created_at: "2026-12-02T10:10:00.000Z",
  },
  {
    id: "demo-s4",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    name: "Ananya Singh",
    roll_no: "10A-04",
    parent_whatsapp: "919876543213",
    created_at: "2026-12-02T10:15:00.000Z",
  },
  {
    id: "demo-s5",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    name: "Rohan Nair",
    roll_no: "10A-05",
    parent_whatsapp: "919876543214",
    created_at: "2026-12-02T10:20:00.000Z",
  },
];

export const QUADRATIC_QUESTIONS: Question[] = [
  {
    id: "q1",
    question: "What are the roots of the quadratic equation x^2 - 5x + 6 = 0?",
    options: ["2 and 3", "-2 and -3", "1 and 6", "-1 and -6"],
    correctIndex: 0,
    subTopic: "Factorization",
    explanation: "Factor x^2 - 5x + 6 = (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3.",
  },
  {
    id: "q2",
    question: "What is the discriminant (D) of 2x^2 - 4x + 3 = 0?",
    options: ["8", "-8", "40", "0"],
    correctIndex: 1,
    subTopic: "Discriminant & Nature of Roots",
    explanation: "D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8.",
  },
  {
    id: "q3",
    question: "If the discriminant D < 0, the quadratic equation has:",
    options: ["Two distinct real roots", "Two equal real roots", "No real roots", "Infinite roots"],
    correctIndex: 2,
    subTopic: "Discriminant & Nature of Roots",
    explanation:
      "When D = b^2 - 4ac < 0, the square root of D is not real, so the equation has no real roots.",
  },
  {
    id: "q4",
    question: "Find the value of k so that x^2 + kx + 9 = 0 has two equal real roots.",
    options: ["3", "6 or -6", "9 or -9", "18"],
    correctIndex: 1,
    subTopic: "Quadratic Formula",
    explanation: "For equal roots, D = 0 => k^2 - 4(1)(9) = 0 => k^2 = 36 => k = 6 or -6.",
  },
  {
    id: "q5",
    question:
      "The product of two consecutive positive integers is 132. Which equation represents the smaller integer x?",
    options: [
      "x^2 + x - 132 = 0",
      "x^2 - x - 132 = 0",
      "x^2 + x + 132 = 0",
      "2x^2 - 132 = 0",
    ],
    correctIndex: 0,
    subTopic: "Word Problems",
    explanation: "The two integers are x and (x + 1). So x(x + 1) = 132 => x^2 + x - 132 = 0.",
  },
  {
    id: "q6",
    question: "Using the quadratic formula, find the sum of the roots of 3x^2 - 12x + 7 = 0.",
    options: ["-4", "4", "7/3", "-7/3"],
    correctIndex: 1,
    subTopic: "Quadratic Formula",
    explanation: "For ax^2 + bx + c = 0, sum of roots = -b/a = -(-12)/3 = 4.",
  },
];

export const LINEAR_QUESTIONS: Question[] = [
  {
    id: "l1",
    question: "Solve using substitution: x + y = 10 and x - y = 2.",
    options: ["x = 6, y = 4", "x = 4, y = 6", "x = 8, y = 2", "x = 5, y = 5"],
    correctIndex: 0,
    subTopic: "Substitution Method",
    explanation:
      "From x - y = 2, x = y + 2. Substituting: (y + 2) + y = 10 => 2y = 8 => y = 4, x = 6.",
  },
  {
    id: "l2",
    question:
      "For two lines a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0, when do they intersect at exactly one point?",
    options: [
      "a1/a2 = b1/b2 = c1/c2",
      "a1/a2 = b1/b2 != c1/c2",
      "a1/a2 != b1/b2",
      "c1 = c2",
    ],
    correctIndex: 2,
    subTopic: "Consistency of Equations",
    explanation: "Lines intersect at a unique point (consistent & independent) when a1/a2 != b1/b2.",
  },
  {
    id: "l3",
    question: "The pair of equations 2x + 3y = 5 and 4x + 6y = 10 represents:",
    options: ["Parallel lines", "Coincident lines", "Intersecting lines", "Perpendicular lines"],
    correctIndex: 1,
    subTopic: "Graphical Representation",
    explanation:
      "Here 2/4 = 3/6 = 5/10 = 1/2. Since all ratios are equal, the lines are coincident.",
  },
  {
    id: "l4",
    question: "Solve by elimination: 2x + y = 7 and x - y = 2.",
    options: ["x = 3, y = 1", "x = 1, y = 3", "x = 4, y = -1", "x = 2, y = 3"],
    correctIndex: 0,
    subTopic: "Elimination Method",
    explanation:
      "Adding both equations gives 3x = 9 => x = 3. Substituting back: 3 - y = 2 => y = 1.",
  },
  {
    id: "l5",
    question:
      "For what value of k will the system kx + 2y = 5 and 3x + y = 1 have NO solution?",
    options: ["k = 3", "k = 6", "k = -6", "k = 2"],
    correctIndex: 1,
    subTopic: "Consistency of Equations",
    explanation: "No solution requires k/3 = 2/1 != 5/1. Hence k = 6.",
  },
  {
    id: "l6",
    question: "Where does the line 3x + 2y = 6 intersect the x-axis?",
    options: ["(0, 3)", "(2, 0)", "(3, 0)", "(0, 2)"],
    correctIndex: 1,
    subTopic: "Graphical Representation",
    explanation: "On the x-axis, y = 0. So 3x = 6 => x = 2. Point is (2, 0).",
  },
];

export const DEMO_TESTS: TestRecord[] = [
  {
    id: "demo-test-quad",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    slug: "quadratic-equations-demo",
    title: "Quadratic Equations Mastery Test",
    topic: "Quadratic Equations",
    questions_json: QUADRATIC_QUESTIONS,
    is_published: true,
    created_at: "2026-12-20T10:00:00.000Z",
  },
  {
    id: "demo-test-lin",
    workspace_id: "demo-workspace-1",
    batch_id: "demo-batch-10a",
    slug: "linear-equations-demo",
    title: "Linear Equations in Two Variables",
    topic: "Linear Equations",
    questions_json: LINEAR_QUESTIONS,
    is_published: true,
    created_at: "2026-12-22T10:00:00.000Z",
  },
];

export const DEMO_SUBMISSIONS: Submission[] = [
  {
    id: "demo-sub-1",
    test_id: "demo-test-quad",
    student_id: "demo-s1",
    student_name: "Aarav Sharma",
    student_identifier: "10A-01",
    answers_json: { q1: 0, q2: 1, q3: 2, q4: 1, q5: 1, q6: 1 },
    score: 5,
    total_questions: 6,
    weak_topics: ["Word Problems"],
    strong_topics: ["Factorization", "Discriminant & Nature of Roots", "Quadratic Formula"],
    submitted_at: "2026-12-26T11:30:00.000Z",
  },
  {
    id: "demo-sub-2",
    test_id: "demo-test-quad",
    student_id: "demo-s2",
    student_name: "Diya Patel",
    student_identifier: "10A-02",
    answers_json: { q1: 0, q2: 0, q3: 0, q4: 1, q5: 1, q6: 1 },
    score: 3,
    total_questions: 6,
    weak_topics: ["Discriminant & Nature of Roots", "Word Problems"],
    strong_topics: ["Factorization", "Quadratic Formula"],
    submitted_at: "2026-12-26T12:15:00.000Z",
  },
  {
    id: "demo-sub-3",
    test_id: "demo-test-quad",
    student_id: "demo-s3",
    student_name: "Kabir Verma",
    student_identifier: "10A-03",
    answers_json: { q1: 0, q2: 1, q3: 2, q4: 1, q5: 0, q6: 1 },
    score: 6,
    total_questions: 6,
    weak_topics: [],
    strong_topics: [
      "Factorization",
      "Discriminant & Nature of Roots",
      "Quadratic Formula",
      "Word Problems",
    ],
    submitted_at: "2026-12-27T09:45:00.000Z",
  },
  {
    id: "demo-sub-4",
    test_id: "demo-test-lin",
    student_id: "demo-s1",
    student_name: "Aarav Sharma",
    student_identifier: "10A-01",
    answers_json: { l1: 0, l2: 2, l3: 1, l4: 0, l5: 1, l6: 1 },
    score: 6,
    total_questions: 6,
    weak_topics: [],
    strong_topics: [
      "Substitution Method",
      "Consistency of Equations",
      "Graphical Representation",
      "Elimination Method",
    ],
    submitted_at: "2026-12-27T14:20:00.000Z",
  },
  {
    id: "demo-sub-5",
    test_id: "demo-test-lin",
    student_id: "demo-s4",
    student_name: "Ananya Singh",
    student_identifier: "10A-04",
    answers_json: { l1: 0, l2: 0, l3: 1, l4: 0, l5: 0, l6: 1 },
    score: 4,
    total_questions: 6,
    weak_topics: ["Consistency of Equations"],
    strong_topics: ["Substitution Method", "Graphical Representation", "Elimination Method"],
    submitted_at: "2026-12-28T07:10:00.000Z",
  },
  {
    id: "demo-sub-6",
    test_id: "demo-test-lin",
    student_id: "demo-s5",
    student_name: "Rohan Nair",
    student_identifier: "10A-05",
    answers_json: { l1: 1, l2: 2, l3: 0, l4: 0, l5: 1, l6: 0 },
    score: 3,
    total_questions: 6,
    weak_topics: ["Substitution Method", "Graphical Representation"],
    strong_topics: ["Consistency of Equations", "Elimination Method"],
    submitted_at: "2026-12-28T11:00:00.000Z",
  },
];

export function getInitialDemoSnapshot(): DashboardSnapshot {
  return {
    workspace: DEMO_WORKSPACE,
    batches: DEMO_BATCHES,
    students: DEMO_STUDENTS,
    tests: DEMO_TESTS,
    submissions: DEMO_SUBMISSIONS,
    isDemo: true,
  };
}

export function findDemoTestBySlug(slug: string): TestRecord | undefined {
  return DEMO_TESTS.find((t) => t.slug === slug);
}
