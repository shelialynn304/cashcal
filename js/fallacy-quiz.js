// Gambler's Fallacy Quiz: 10 questions, one correct answer each, with the math shown after every answer.
// Every number below is checked in math_sources-style comments next to it. European wheel: 37 pockets, 18 red.
(function () {
  const questions = [
    {
      question: 'Red has hit 8 times in a row on a European roulette wheel. What is the chance the next spin is red?',
      answers: [
        { text: 'Lower than usual. Black is due.' },
        { text: 'Higher than usual. Red is hot.' },
        { text: 'About 48.6%, the same as every other spin.', correct: true },
        { text: 'Exactly 50%.' }
      ],
      // 18 red pockets / 37 = 0.4865
      explanation: 'The wheel has no memory. 18 of the 37 pockets are red, so every spin is 18/37 = 48.6% red, no matter what came before. It is not 50% because the green 0 is neither red nor black.'
    },
    {
      question: 'Which set of 10 coin flips is more likely: H H H H H H H H H H, or H T H H T T H T H T?',
      answers: [
        { text: 'The mixed-looking one.' },
        { text: 'They are exactly equally likely.', correct: true },
        { text: 'All heads, because streaks run in patterns.' },
        { text: 'It depends on what came before.' }
      ],
      // (1/2)^10 = 1/1024
      explanation: 'Each exact sequence of 10 fair flips has a 1 in 1,024 chance. The mixed one only looks more likely because there are many more sequences that look mixed than sequences that look like a streak.'
    },
    {
      question: 'A regular video slot (no jackpot meter that must hit by a set amount) has gone 300 spins without a bonus. Is it due?',
      answers: [
        { text: 'Yes. Slots are programmed to pay out on a schedule.' },
        { text: 'Yes, but only if you keep the same bet size.' },
        { text: 'No. The next spin has the same bonus chance as any other spin.', correct: true },
        { text: 'No. A long drought means the machine has gone cold, so the bonus chance is lower now.' }
      ],
      explanation: 'Regulated slots draw every spin independently from a random number generator, so a drought does not make the next spin luckier or unluckier. The real exception is a "must-hit-by" progressive jackpot, where the meter has a cap; those are labeled on the machine. Bonus rounds on ordinary slots have no such cap.'
    },
    {
      question: 'Before you sit down, 10 reds in a row has about a 0.07% chance (roughly 1 in 1,350). You have just watched 9 reds in a row. What is the chance the next spin makes it 10?',
      answers: [
        { text: 'About 0.07%, so bet black.' },
        { text: 'About 48.6%.', correct: true },
        { text: 'About 10%.' },
        { text: 'Zero. Ten in a row basically never happens.' }
      ],
      // (18/37)^10 = 0.000743 ~ 1 in 1,347
      explanation: 'The 0.07% figure is the chance of the whole run before it starts. Nine of those reds have already happened, so only one spin is left in doubt, and that spin is 48.6% red like every other.'
    },
    {
      question: 'Over 37 spins of a European wheel, about how many different numbers should you expect to see?',
      answers: [
        { text: 'All 37. Every number should come up once.' },
        { text: 'About 34.' },
        { text: 'About 23 or 24, with roughly 13 numbers not showing up at all.', correct: true },
        { text: 'About 12.' }
      ],
      // 37 * (1 - (36/37)^37) = 23.57 distinct; 13.43 missing
      explanation: 'Expected distinct numbers = 37 x (1 - (36/37)^37), about 23.6. So roughly 13 numbers usually miss in any 37 spins. "Cold" numbers are normal, not a sign that they are due.'
    },
    {
      question: 'After 100 spins you have seen 38 reds, about 10 fewer than the 48.6 you would expect. What usually happens over the next 900 spins?',
      answers: [
        { text: 'Extra reds show up to close the 10-red gap.' },
        { text: 'The 10-red gap is expected to stay, but as a percentage it shrinks from about 10.6 points to about 1.1.', correct: true },
        { text: 'Red keeps running behind because the wheel is cold on red.' },
        { text: 'The count resets to exactly 48.6% by spin 1,000.' }
      ],
      // next 900 spins: 900 * 18/37 = 437.84 reds expected; (38 + 437.84) / 1000 = 47.58% vs 48.65%
      explanation: 'The wheel never "makes up" a shortfall. You expect 437.8 reds in the next 900 spins, the normal rate, so the gap of about 10 stays. But 10 out of 1,000 is a much smaller share than 10 out of 100. Averages settle down by dilution, not by correction.'
    },
    {
      question: 'At a craps table, the shooter has made four winning passes in a row. What does that tell you about the next roll?',
      answers: [
        { text: 'The shooter is hot, so the next roll is more likely to win.' },
        { text: 'The shooter is due to seven out.' },
        { text: 'Nothing. The dice have the same odds on every roll.', correct: true },
        { text: 'The pass line odds go up to 50%.' }
      ],
      explanation: 'Dice have no memory of who rolled them or what they did last time. The "hot hand" and "due to lose" are the same mistake facing in opposite directions. The pass line wins 244/495 (about 49.3%) on every come-out cycle, streak or no streak.'
    },
    {
      question: 'In which game can earlier results really change the odds of what comes next?',
      answers: [
        { text: 'Roulette, after a long run of one color.' },
        { text: 'Blackjack dealt from a shoe, because used cards are not put back until the shuffle.', correct: true },
        { text: 'Slots, after a long dry spell.' },
        { text: 'Craps, after several sevens.' }
      ],
      explanation: 'Blackjack cards are dealt without replacement, so if many low cards have come out, the rest of the shoe really is richer in high cards. That is why card counting works on paper. Roulette, dice, and slot spins reset completely every time.'
    },
    {
      question: 'You double your roulette bet after every loss (Martingale). What happens to the house edge on a standard European wheel?',
      answers: [
        { text: 'It drops to zero, because one win recovers every loss.' },
        { text: 'It stays at 2.70% of every dollar you bet.', correct: true },
        { text: 'It goes negative, so the player has the edge.' },
        { text: 'It drops to about 1.35%.' }
      ],
      // European house edge 1/37 = 2.70%
      explanation: 'Every bet still loses 2.70 cents per dollar on average. Doubling just pushes more total money through the wheel, so your expected loss grows, and a long losing streak can hit the table maximum or empty your bankroll first. (Tables with La Partage or En Prison rules cut the even-money edge to about 1.35%, but that comes from the table rule, not from doubling.)'
    },
    {
      question: 'Zero has not come up in the last 74 spins, twice as long as the 37 it "should" take. What is the chance it hits on the next spin?',
      answers: [
        { text: 'Much higher than usual. It is overdue.' },
        { text: '1 in 37, about 2.7%, same as always.', correct: true },
        { text: 'About 50%.' },
        { text: 'Lower, because the wheel must be biased against zero.' }
      ],
      // (36/37)^74 = 0.1317 ~ 13% chance of a 74-spin drought
      explanation: 'A 74-spin drought on zero happens about 13% of the time, so it is common and not evidence of anything. The next spin is still 1/37 = 2.7%. "Once every 37 spins" is an average, not a schedule.'
    }
  ];

  const scoreBands = [
    { min: 10, title: 'Perfect score. The wheel cannot fool you.', body: 'You know that independent spins have no memory, and you know the real exceptions. Now see what that looks like with money on the line.' },
    { min: 8, title: 'Sharp. A couple of "due" instincts slipped through.', body: 'Most people miss at least two of these. Check the explanations you missed; they are the ones that cost real players money.' },
    { min: 5, title: 'Halfway there. Your gut still believes in "due".', body: 'That is normal. Human brains are built to see patterns. The simulators below let you watch streaks happen and see the house edge stay put.' },
    { min: 0, title: 'Your gut is betting on patterns that are not there.', body: 'Good news: that is exactly what this quiz is for. Run a few hundred spins in the roulette simulator and watch how often "impossible" streaks show up.' }
  ];

  const els = {
    card: document.getElementById('fallacy-quiz-card'),
    result: document.getElementById('fallacy-quiz-result'),
    title: document.getElementById('fallacy-quiz-title'),
    options: document.getElementById('fallacy-quiz-options'),
    feedback: document.getElementById('fallacy-quiz-feedback'),
    next: document.getElementById('fallacy-quiz-next'),
    progressText: document.getElementById('fallacy-progress-text'),
    progressScore: document.getElementById('fallacy-progress-score'),
    progressBar: document.getElementById('fallacy-progress-bar')
  };
  if (!els.card || !els.options) return;

  let current = 0;
  let score = 0;
  let answered = false;

  function track(eventName, params) {
    const payload = Object.assign({ quiz_name: 'gamblers_fallacy' }, params || {});
    try {
      if (typeof window.gtag === 'function') window.gtag('event', eventName, payload);
      if (typeof window.amplitudeTrack === 'function') window.amplitudeTrack(eventName, payload);
    } catch (e) {
      // Analytics must never break the quiz.
    }
  }

  function scrollBehavior() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  function updateProgress() {
    const number = Math.min(current + 1, questions.length);
    els.progressText.textContent = `Question ${number} of ${questions.length}`;
    els.progressScore.textContent = `Score: ${score}`;
    els.progressBar.style.width = `${Math.round((number / questions.length) * 100)}%`;
  }

  function shuffled(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function render(moveFocus) {
    const q = questions[current];
    answered = false;
    updateProgress();
    els.title.textContent = q.question;
    els.options.innerHTML = '';
    els.feedback.hidden = true;
    els.feedback.innerHTML = '';
    els.next.hidden = true;

    shuffled(q.answers).forEach(function (answer) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-answer';
      button.textContent = answer.text;
      if (answer.correct) button.dataset.correct = 'true';
      button.addEventListener('click', function () { choose(button, Boolean(answer.correct)); });
      els.options.appendChild(button);
    });

    if (moveFocus) {
      els.title.setAttribute('tabindex', '-1');
      els.title.focus({ preventScroll: true });
    }
  }

  function choose(button, isCorrect) {
    if (answered) return;
    answered = true;
    if (current === 0) track('quiz_start', { question_count: questions.length });
    if (isCorrect) score += 1;

    els.options.querySelectorAll('.quiz-answer').forEach(function (b) {
      b.disabled = true;
      if (b.dataset.correct === 'true') b.classList.add('is-correct');
    });
    if (!isCorrect) button.classList.add('is-wrong');

    const verdict = document.createElement('strong');
    verdict.textContent = isCorrect ? 'Correct.' : 'Not quite.';
    const explanation = document.createElement('p');
    explanation.textContent = questions[current].explanation;
    els.feedback.className = `quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`;
    els.feedback.appendChild(verdict);
    els.feedback.appendChild(explanation);
    els.feedback.hidden = false;

    els.next.textContent = current + 1 >= questions.length ? 'See my score' : 'Next question';
    els.next.hidden = false;
    els.next.focus({ preventScroll: true });
    els.next.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
    updateProgress();
    track('quiz_answer', { question_number: current + 1, question_count: questions.length, correct: isCorrect });
  }

  function next() {
    current += 1;
    if (current >= questions.length) {
      showResult();
      return;
    }
    render(true);
    els.card.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }

  function showResult() {
    const band = scoreBands.find(function (b) { return score >= b.min; });
    track('quiz_complete', { score: score, question_count: questions.length });
    els.card.hidden = true;
    els.result.hidden = false;
    els.result.innerHTML = `
      <span class="eyebrow">Your score</span>
      <h2>${score} out of ${questions.length}</h2>
      <h3>${band.title}</h3>
      <p>${band.body}</p>
      <div class="quiz-tool-block">
        <h3>See it for yourself</h3>
        <div class="quiz-tool-links">
          <a class="btn btn-primary" href="roulette-simulator.html#roulette-theory-title" data-quiz-tool-link>Roulette Simulator: math vs. your session</a>
          <a class="btn btn-secondary" href="roulette-strategy-simulator.html" data-quiz-tool-link>Test Martingale vs flat betting</a>
          <a class="btn btn-secondary" href="slot-simulator.html" data-quiz-tool-link>Watch slot droughts happen</a>
        </div>
      </div>
      <p class="quiz-responsible-note">Educational use only. Knowing the math does not guarantee wins, and the house usually has the edge. If you notice yourself chasing a number or a streak, that is a good moment to take a break. See our <a href="responsible-gambling.html">responsible gambling resources</a>.</p>
      <div class="quiz-result-actions">
        <button type="button" class="btn btn-secondary" id="fallacy-quiz-retake">Retake quiz</button>
      </div>
    `;
    els.result.querySelectorAll('[data-quiz-tool-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        track('quiz_tool_click', { score: score, destination: link.getAttribute('href') });
      });
    });
    document.getElementById('fallacy-quiz-retake').addEventListener('click', function () {
      track('quiz_retake', { score: score });
      current = 0;
      score = 0;
      els.result.hidden = true;
      els.result.innerHTML = '';
      els.card.hidden = false;
      render(true);
      els.card.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    });
    const heading = els.result.querySelector('h2');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    els.result.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }

  els.next.addEventListener('click', next);
  render(false);
})();
