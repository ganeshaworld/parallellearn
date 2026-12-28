-- =============================================================================
-- ParallelLearn — Sample Seed Data (Class 10 Mathematics)
-- Product by Technopie Consultant Pvt. Ltd.
--
-- HOW TO RUN:
--   1. Run supabase/schema.sql first.
--   2. Sign up at least one user in your app (/auth) or Supabase Auth Dashboard.
--   3. Run this file in Supabase SQL Editor.
--      It attaches the demo workspace to the first auth user it finds (or replace
--      v_owner_email below with your specific signup email).
-- =============================================================================

do $$
declare
  v_owner_email text := null; -- Optional: set to 'teacher@example.com'
  v_owner_id uuid;
  v_workspace_id uuid;
  v_batch_id uuid;
  v_test_quad_id uuid;
  v_test_lin_id uuid;
  v_s1 uuid;
  v_s2 uuid;
  v_s3 uuid;
  v_s4 uuid;
  v_s5 uuid;
begin
  if v_owner_email is not null then
    select id into v_owner_id from auth.users where email = v_owner_email limit 1;
  else
    select id into v_owner_id from auth.users order by created_at asc limit 1;
  end if;

  if v_owner_id is null then
    raise notice 'No auth.users found yet. Create an account in /auth first, then re-run seed.sql.';
    return;
  end if;

  -- Idempotency check: skip if demo tests already exist
  if exists (select 1 from public.tests where slug = 'quadratic-equations-demo') then
    raise notice 'Seed data already exists (quadratic-equations-demo found). Skipping.';
    return;
  end if;

  -- 1. Workspace
  insert into public.workspaces (owner_id, name, mode)
  values (v_owner_id, 'Apex Coaching Classes', 'institute')
  returning id into v_workspace_id;

  -- 2. Batch
  insert into public.batches (workspace_id, name, subject, grade_level)
  values (v_workspace_id, 'Class 10 - Batch A', 'Mathematics', 'Class 10')
  returning id into v_batch_id;

  -- 3. Students (placeholder Indian mobile numbers)
  insert into public.students (workspace_id, batch_id, name, roll_no, parent_whatsapp)
  values (v_workspace_id, v_batch_id, 'Aarav Sharma', '10A-01', '919876543210')
  returning id into v_s1;

  insert into public.students (workspace_id, batch_id, name, roll_no, parent_whatsapp)
  values (v_workspace_id, v_batch_id, 'Diya Patel', '10A-02', '919876543211')
  returning id into v_s2;

  insert into public.students (workspace_id, batch_id, name, roll_no, parent_whatsapp)
  values (v_workspace_id, v_batch_id, 'Kabir Verma', '10A-03', '919876543212')
  returning id into v_s3;

  insert into public.students (workspace_id, batch_id, name, roll_no, parent_whatsapp)
  values (v_workspace_id, v_batch_id, 'Ananya Singh', '10A-04', '919876543213')
  returning id into v_s4;

  insert into public.students (workspace_id, batch_id, name, roll_no, parent_whatsapp)
  values (v_workspace_id, v_batch_id, 'Rohan Nair', '10A-05', '919876543214')
  returning id into v_s5;

  -- 4a. Test 1: Quadratic Equations
  insert into public.tests (workspace_id, batch_id, slug, title, topic, is_published, questions_json)
  values (
    v_workspace_id,
    v_batch_id,
    'quadratic-equations-demo',
    'Quadratic Equations Mastery Test',
    'Quadratic Equations',
    true,
    '[
      {
        "id": "q1",
        "question": "What are the roots of the quadratic equation x^2 - 5x + 6 = 0?",
        "options": ["2 and 3", "-2 and -3", "1 and 6", "-1 and -6"],
        "correctIndex": 0,
        "subTopic": "Factorization",
        "explanation": "Factor x^2 - 5x + 6 = (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3."
      },
      {
        "id": "q2",
        "question": "What is the discriminant (D) of 2x^2 - 4x + 3 = 0?",
        "options": ["8", "-8", "40", "0"],
        "correctIndex": 1,
        "subTopic": "Discriminant & Nature of Roots",
        "explanation": "D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8."
      },
      {
        "id": "q3",
        "question": "If the discriminant D < 0, the quadratic equation has:",
        "options": ["Two distinct real roots", "Two equal real roots", "No real roots", "Infinite roots"],
        "correctIndex": 2,
        "subTopic": "Discriminant & Nature of Roots",
        "explanation": "When D = b^2 - 4ac < 0, the square root of D is not real, so the equation has no real roots."
      },
      {
        "id": "q4",
        "question": "Find the value of k so that x^2 + kx + 9 = 0 has two equal real roots.",
        "options": ["3", "6 or -6", "9 or -9", "18"],
        "correctIndex": 1,
        "subTopic": "Quadratic Formula",
        "explanation": "For equal roots, D = 0 => k^2 - 4(1)(9) = 0 => k^2 = 36 => k = 6 or -6."
      },
      {
        "id": "q5",
        "question": "The product of two consecutive positive integers is 132. Which equation represents the smaller integer x?",
        "options": ["x^2 + x - 132 = 0", "x^2 - x - 132 = 0", "x^2 + x + 132 = 0", "2x^2 - 132 = 0"],
        "correctIndex": 0,
        "subTopic": "Word Problems",
        "explanation": "The two integers are x and (x + 1). So x(x + 1) = 132 => x^2 + x - 132 = 0."
      },
      {
        "id": "q6",
        "question": "Using the quadratic formula, find the sum of the roots of 3x^2 - 12x + 7 = 0.",
        "options": ["-4", "4", "7/3", "-7/3"],
        "correctIndex": 1,
        "subTopic": "Quadratic Formula",
        "explanation": "For ax^2 + bx + c = 0, sum of roots = -b/a = -(-12)/3 = 4."
      }
    ]'::jsonb
  )
  returning id into v_test_quad_id;

  -- 4b. Test 2: Linear Equations in Two Variables
  insert into public.tests (workspace_id, batch_id, slug, title, topic, is_published, questions_json)
  values (
    v_workspace_id,
    v_batch_id,
    'linear-equations-demo',
    'Linear Equations in Two Variables',
    'Linear Equations',
    true,
    '[
      {
        "id": "l1",
        "question": "Solve using substitution: x + y = 10 and x - y = 2.",
        "options": ["x = 6, y = 4", "x = 4, y = 6", "x = 8, y = 2", "x = 5, y = 5"],
        "correctIndex": 0,
        "subTopic": "Substitution Method",
        "explanation": "From x - y = 2, x = y + 2. Substituting: (y + 2) + y = 10 => 2y = 8 => y = 4, x = 6."
      },
      {
        "id": "l2",
        "question": "For two lines a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0, when do they intersect at exactly one point?",
        "options": ["a1/a2 = b1/b2 = c1/c2", "a1/a2 = b1/b2 != c1/c2", "a1/a2 != b1/b2", "c1 = c2"],
        "correctIndex": 2,
        "subTopic": "Consistency of Equations",
        "explanation": "Lines intersect at a unique point (consistent & independent) when a1/a2 != b1/b2."
      },
      {
        "id": "l3",
        "question": "The pair of equations 2x + 3y = 5 and 4x + 6y = 10 represents:",
        "options": ["Parallel lines", "Coincident lines", "Intersecting lines", "Perpendicular lines"],
        "correctIndex": 1,
        "subTopic": "Graphical Representation",
        "explanation": "Here 2/4 = 3/6 = 5/10 = 1/2. Since all ratios are equal, the lines are coincident (infinitely many solutions)."
      },
      {
        "id": "l4",
        "question": "Solve by elimination: 2x + y = 7 and x - y = 2.",
        "options": ["x = 3, y = 1", "x = 1, y = 3", "x = 4, y = -1", "x = 2, y = 3"],
        "correctIndex": 0,
        "subTopic": "Elimination Method",
        "explanation": "Adding both equations gives 3x = 9 => x = 3. Substituting back: 3 - y = 2 => y = 1."
      },
      {
        "id": "l5",
        "question": "For what value of k will the system kx + 2y = 5 and 3x + y = 1 have NO solution?",
        "options": ["k = 3", "k = 6", "k = -6", "k = 2"],
        "correctIndex": 1,
        "subTopic": "Consistency of Equations",
        "explanation": "No solution requires k/3 = 2/1 != 5/1. Hence k = 6."
      },
      {
        "id": "l6",
        "question": "Where does the line 3x + 2y = 6 intersect the x-axis?",
        "options": ["(0, 3)", "(2, 0)", "(3, 0)", "(0, 2)"],
        "correctIndex": 1,
        "subTopic": "Graphical Representation",
        "explanation": "On the x-axis, y = 0. So 3x = 6 => x = 2. Point is (2, 0)."
      }
    ]'::jsonb
  )
  returning id into v_test_lin_id;

  -- 5. Sample Submissions
  insert into public.submissions (
    test_id, student_id, student_name, student_identifier, answers_json,
    score, total_questions, weak_topics, strong_topics, submitted_at
  ) values
  (
    v_test_quad_id, v_s1, 'Aarav Sharma', '10A-01',
    '{"q1":0,"q2":1,"q3":2,"q4":1,"q5":1,"q6":1}'::jsonb,
    5, 6,
    array['Word Problems'],
    array['Factorization', 'Discriminant & Nature of Roots', 'Quadratic Formula'],
    now() - interval '2 days'
  ),
  (
    v_test_quad_id, v_s2, 'Diya Patel', '10A-02',
    '{"q1":0,"q2":0,"q3":0,"q4":1,"q5":1,"q6":1}'::jsonb,
    3, 6,
    array['Discriminant & Nature of Roots', 'Word Problems'],
    array['Factorization', 'Quadratic Formula'],
    now() - interval '2 days'
  ),
  (
    v_test_quad_id, v_s3, 'Kabir Verma', '10A-03',
    '{"q1":0,"q2":1,"q3":2,"q4":1,"q5":0,"q6":1}'::jsonb,
    6, 6,
    array[]::text[],
    array['Factorization', 'Discriminant & Nature of Roots', 'Quadratic Formula', 'Word Problems'],
    now() - interval '1 day'
  ),
  (
    v_test_lin_id, v_s1, 'Aarav Sharma', '10A-01',
    '{"l1":0,"l2":2,"l3":1,"l4":0,"l5":1,"l6":1}'::jsonb,
    6, 6,
    array[]::text[],
    array['Substitution Method', 'Consistency of Equations', 'Graphical Representation', 'Elimination Method'],
    now() - interval '1 day'
  ),
  (
    v_test_lin_id, v_s4, 'Ananya Singh', '10A-04',
    '{"l1":0,"l2":0,"l3":1,"l4":0,"l5":0,"l6":1}'::jsonb,
    4, 6,
    array['Consistency of Equations'],
    array['Substitution Method', 'Graphical Representation', 'Elimination Method'],
    now() - interval '12 hours'
  ),
  (
    v_test_lin_id, v_s5, 'Rohan Nair', '10A-05',
    '{"l1":1,"l2":2,"l3":0,"l4":0,"l5":1,"l6":0}'::jsonb,
    3, 6,
    array['Substitution Method', 'Graphical Representation'],
    array['Consistency of Equations', 'Elimination Method'],
    now() - interval '6 hours'
  );

  raise notice 'ParallelLearn demo seed complete for workspace %', v_workspace_id;
end $$;
