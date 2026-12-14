(function () {
  const SUPABASE_URL = 'https://rrkynndpsphrghtequpc.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJya3lubmRwc3BocmdodGVxdXBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3NjEwNzYsImV4cCI6MjEwMTMzNzA3Nn0.P8Klj0UUJ58miAL2bjR1_iagxyA1TjNXxonb1SYLy6w';

  const answers = {
    q1: 'true', q2: 'a', q3: 'b', q4: 'false', q5: 'b',
    q6: 'false', q7: 'a', q8: 'true', q9: 'a', q10: 'false',
  };

  function cfg() {
    return window.STUDENT_CONFIG || {};
  }

  const supabaseClient = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  let COURSE_ID = null;
  let currentUser = null;
  let isSignUp = false;

  function showSection(id) {
    ['loading', 'auth-section', 'locked-section', 'course-section'].forEach((name) => {
      const el = document.getElementById(name);
      if (el) el.style.display = 'none';
    });
    const target = document.getElementById(id);
    if (target) target.style.display = 'block';
  }

  function setStatus(text, ok) {
    const el = document.getElementById('auth-error');
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('ok', !!ok);
    el.classList.toggle('bad', !!text && !ok);
  }

  function applyMode() {
    const c = cfg();
    const title = document.getElementById('auth-title');
    const button = document.getElementById('auth-btn');
    const name = document.getElementById('full-name');
    const nameLabel = document.querySelector('label[for="full-name"]');
    const toggleText = document.getElementById('toggle-text');
    const toggleLink = document.getElementById('toggle-link');
    if (title) title.textContent = isSignUp ? c.signUp : c.signIn;
    if (button) button.textContent = isSignUp ? c.register : c.enter;
    if (name) name.style.display = isSignUp ? 'block' : 'none';
    if (nameLabel) nameLabel.style.display = isSignUp ? 'block' : 'none';
    if (toggleText) toggleText.textContent = isSignUp ? c.hasAccount : c.noAccount;
    if (toggleLink) toggleLink.textContent = isSignUp ? c.goSignIn : c.create;
  }

  document.getElementById('toggle-link')?.addEventListener('click', () => {
    isSignUp = !isSignUp;
    setStatus('', false);
    applyMode();
  });

  document.getElementById('auth-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      setStatus(cfg().missingLibrary, false);
      return;
    }
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const fullName = document.getElementById('full-name').value;
    setStatus('', false);
    try {
      if (isSignUp) {
        const { error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) setStatus(error.message, false);
        else setStatus(cfg().created, true);
      } else {
        const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) setStatus(error.message, false);
      }
    } catch (err) {
      setStatus(err.message, false);
    }
  });

  async function logout() {
    if (supabaseClient) await supabaseClient.auth.signOut();
    location.reload();
  }
  window.logout = logout;

  async function checkAccess(user) {
    currentUser = user;
    const emailEl = document.getElementById('user-email');
    if (emailEl) emailEl.textContent = user.email;
    try {
      const { data: course, error: courseError } = await supabaseClient
        .from('courses')
        .select('id')
        .eq('slug', 'fundamentos-naturopatia')
        .single();

      if (courseError || !course) {
        console.error('Course error:', courseError);
        showSection('locked-section');
        return;
      }
      COURSE_ID = course.id;

      const { data: enrollment } = await supabaseClient
        .from('enrollments')
        .select('id')
        .eq('user_id', user.id)
        .eq('course_id', COURSE_ID)
        .eq('status', 'active')
        .maybeSingle();

      showSection(enrollment ? 'course-section' : 'locked-section');
    } catch (err) {
      console.error('checkAccess error:', err);
      showSection('locked-section');
    }
  }

  document.getElementById('quizForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!supabaseClient || !currentUser) return;
    let score = 0;
    const userAnswers = {};
    for (const key of Object.keys(answers)) {
      const selected = document.querySelector(`input[name="${key}"]:checked`);
      userAnswers[key] = selected ? selected.value : null;
      if (selected && selected.value === answers[key]) score += 1;
    }
    try {
      await supabaseClient.from('quiz_attempts').insert({
        user_id: currentUser.id,
        course_id: COURSE_ID,
        score,
        total_questions: 10,
        answers: userAnswers,
      });
    } catch (err) {
      console.error('Error saving quiz:', err);
    }
    const c = cfg();
    document.getElementById('scoreDisplay').textContent = `${score}/10`;
    const feedback = score >= 8 ? c.high : score >= 5 ? c.mid : c.low;
    document.getElementById('feedback').textContent = feedback;
    const results = document.getElementById('results');
    results.style.display = 'block';
    results.scrollIntoView({ behavior: 'smooth' });
  });

  async function init() {
    try {
      const timeout = setTimeout(() => showSection('auth-section'), 4000);
      const { data: { session }, error } = await supabaseClient.auth.getSession();
      clearTimeout(timeout);
      if (error) {
        showSection('auth-section');
        return;
      }
      if (session?.user) await checkAccess(session.user);
      else showSection('auth-section');

      supabaseClient.auth.onAuthStateChange(async (_event, next) => {
        if (next?.user) await checkAccess(next.user);
        else showSection('auth-section');
      });
    } catch (err) {
      console.error('Init error:', err);
      showSection('auth-section');
    }
  }

  applyMode();
  if (supabaseClient) init();
  else {
    showSection('auth-section');
    setStatus(cfg().missingLibrary, false);
  }
})();
