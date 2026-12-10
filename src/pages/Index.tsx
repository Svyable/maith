import { useState, useCallback, useEffect, useRef, lazy, Suspense } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SiteShell } from '@/components/layout/SiteShell';
import { HomeScreen } from '@/components/HomeScreen';
import { useQuiz } from '@/hooks/useQuiz';
import { useQuizSession } from '@/hooks/useQuizSession';

import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { type Difficulty, DEFAULT_DIFFICULTIES, TOPIC_MAP } from '@/config/constants';
import { resolveTopicSlugs } from '@/config/content-registry';
import { QUIZ_FIELD_MAP } from '@/config/fields';
import { resolveQuizTopics } from '@/domain/quiz';
import { t } from '@/i18n';
import { Button } from '@/components/ui/button';
import { LEARNING_JOURNEY_MAP } from '@/config/learning-journeys';
import { resolveFocus, FOCUS_CAP } from '@/domain/quiz/focused-practice';
import { APP_PATHS } from '@/config/site-navigation';

type Screen = 'home' | 'quiz' | 'results';

const JOURNEY_DIAGNOSTIC_DIFFICULTIES: Difficulty[] = ['EASY', 'HARD'];

const QuizScreen = lazy(() => import('@/components/QuizScreen').then((module) => ({ default: module.QuizScreen })));
const QuizResults = lazy(() => import('@/components/QuizResults').then((module) => ({ default: module.QuizResults })));

function isStandardField(slug: string | null): slug is string {
  if (!slug) return false;
  return Boolean(QUIZ_FIELD_MAP[slug]);
}

function resolveRequestedTopics(slug: string | null): string[] {
  if (!slug) return [];
  return resolveTopicSlugs(slug).filter((topic) => Boolean(TOPIC_MAP[topic]));
}

const Index = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestedTopic = searchParams.get('topic');
  const requestedField = searchParams.get('field');
  const requestedDiagnostic = searchParams.get('diagnostic');
  const requestedConcept = searchParams.get('concept');
  const focus = !requestedDiagnostic ? resolveFocus(requestedConcept) : undefined;
  const focusRequested = !requestedDiagnostic && requestedConcept !== null;
  const diagnosticJourney = requestedDiagnostic
    ? LEARNING_JOURNEY_MAP[requestedDiagnostic]
    : undefined;
  const diagnosticTopics = diagnosticJourney
    ? [...diagnosticJourney.topicSlugs]
    : [];
  const validRequestedTopics = resolveRequestedTopics(requestedTopic);
  const requestedTopicField = validRequestedTopics.length > 0
    ? TOPIC_MAP[validRequestedTopics[0]].field
    : null;
  const initialField = requestedTopicField
    ?? (isStandardField(requestedField) ? requestedField : 'all');

  const [screen, setScreen] = useState<Screen>('home');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    () => diagnosticTopics.length > 0 ? diagnosticTopics : validRequestedTopics,
  );
  const [selectedField, setSelectedField] = useState<string>(
    diagnosticJourney ? 'all' : initialField,
  );
  const [selectedDifficulties, setSelectedDifficulties] = useState<Difficulty[]>(
    diagnosticJourney ? JOURNEY_DIAGNOSTIC_DIFFICULTIES : DEFAULT_DIFFICULTIES,
  );
  
  const { user, signOut } = useAuth();
  const { profile } = useProfile();

  const {
    state,
    currentQuestion,
    answer,
    eliminateOptions,
    nextQuestion,
    skipQuestion,
    endQuiz,
    restartQuiz,
    restartDiagnostic,
    restartFocus,
    practiceUnresolved,
    totalQuestions,
  } = useQuiz(selectedTopics, selectedDifficulties);

  // Ref to trigger timeout auto-answer from within QuizScreen
  const timeoutRef = useRef<(() => void) | null>(null);
  const diagnosticStartedRef = useRef<string | null>(null);

  const handleTimeout = useCallback(() => {
    timeoutRef.current?.();
  }, []);

  const currentQuestionResolved = currentQuestion
    ? state.answeredIds.includes(currentQuestion.id)
    : false;

  const {
    timeLeft, fraction,
    resetTimer, resetSession,
    handleSessionUpdate,
  } = useQuizSession({
    difficulties: selectedDifficulties,
    isQuizActive: screen === 'quiz' && !currentQuestionResolved,
    quizState: state,
    sessionTag: 'quiz',
    topics: selectedTopics,
    onTimeout: handleTimeout,
  });

  const startJourneyDiagnostic = useCallback(() => {
    if (!diagnosticJourney) return;

    const topics = [...diagnosticJourney.topicSlugs];
    setSelectedTopics(topics);
    setSelectedField('all');
    setSelectedDifficulties(JOURNEY_DIAGNOSTIC_DIFFICULTIES);
    resetSession();
    setScreen('quiz');
    restartDiagnostic(topics, JOURNEY_DIAGNOSTIC_DIFFICULTIES);
  }, [diagnosticJourney, resetSession, restartDiagnostic]);

  useEffect(() => {
    if (diagnosticJourney) {
      if (diagnosticStartedRef.current !== diagnosticJourney.id) {
        diagnosticStartedRef.current = diagnosticJourney.id;
        startJourneyDiagnostic();
      }
      return;
    }

    diagnosticStartedRef.current = null;
    const nextTopics = resolveRequestedTopics(requestedTopic);
    if (nextTopics.length > 0) {
      setSelectedTopics(nextTopics);
      setSelectedField(TOPIC_MAP[nextTopics[0]].field);
      setSelectedDifficulties(DEFAULT_DIFFICULTIES);
      setScreen('home');
      return;
    }

    if (isStandardField(requestedField)) {
      setSelectedTopics([]);
      setSelectedField(requestedField);
      setSelectedDifficulties(DEFAULT_DIFFICULTIES);
      setScreen('home');
    }
  }, [diagnosticJourney, requestedTopic, requestedField, startJourneyDiagnostic]);

  const startFocused = () => {
    if (!focus) return;
    const diffs:Difficulty[] = ['EASY','HARD','SOTA'];
    setSelectedTopics(focus.topics);
    setSelectedField('all');
    setSelectedDifficulties(diffs);
    resetSession();
    setScreen('quiz');
    restartFocus(focus.topics, focus.concept.id, diffs);
  };
  const leaveFocus = () => { setScreen('home'); navigate(APP_PATHS.home); };

  const handleNext = useCallback(() => {
    nextQuestion();
    resetTimer();
  }, [nextQuestion, resetTimer]);

  const handleSkip = useCallback(() => {
    skipQuestion();
    resetTimer();
  }, [skipQuestion, resetTimer]);

  const handleEndQuiz = useCallback(() => {
    endQuiz();
  }, [endQuiz]);

  const handlePracticeUnresolved = useCallback(() => {
    if (state.missedQuestions.length === 0 && state.skippedQuestions.length === 0) return;
    resetSession();
    practiceUnresolved();
    setScreen('quiz');
  }, [practiceUnresolved, resetSession, state.missedQuestions.length, state.skippedQuestions.length]);

  useEffect(() => {
    if (state.isFinished && screen === 'quiz') {
      setScreen('results');
    }
  }, [state.isFinished, screen]);

  const startQuiz = useCallback(() => {
    const effectiveTopics = resolveQuizTopics(selectedTopics, selectedField);
    resetSession();
    setScreen('quiz');
    restartQuiz(effectiveTopics, selectedDifficulties);
  }, [restartQuiz, selectedTopics, selectedField, selectedDifficulties, resetSession]);

  const toggleTopic = useCallback((topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  }, []);

  const useAllTopics = useCallback(() => {
    setSelectedTopics([]);
  }, []);

  const toggleDifficulty = useCallback((d: Difficulty) => {
    setSelectedDifficulties((prev) => {
      if (prev.includes(d)) {
        if (prev.length <= 1) return prev; // Must keep at least one
        return prev.filter((x) => x !== d);
      }
      return [...prev, d];
    });
  }, []);

  return (
    <SiteShell streak={state.streak} showStreak={screen === 'quiz'} showFooter={screen === 'home'}>
      <main className="relative z-10 flex-1 px-4 py-6 max-w-lg md:max-w-3xl lg:max-w-5xl mx-auto w-full">
        <Suspense fallback={<div className="min-h-48" aria-hidden="true" />}>
        <AnimatePresence mode="wait">
          {screen === 'home' && focusRequested && (
            <section className="mx-auto max-w-lg space-y-4 rounded-2xl border border-primary/30 bg-card p-6">
              <p className="text-xs font-bold tracking-widest text-primary">FOCUSED CONCEPT PRACTICE</p>
              <h1 className="text-2xl font-display font-bold">{focus?.concept.label ?? 'Unknown concept'}</h1>
              <p className="text-sm text-muted-foreground">{focus ? `Practice up to ${FOCUS_CAP} questions with this exact primary concept tag across available difficulties. A short round is evidence, not a mastery certificate.` : 'This concept is not an active practice target.'}</p>
              {focus&&<Button onClick={startFocused}>Start focused practice</Button>}
              <Button variant="outline" onClick={leaveFocus}>Back to standard practice</Button>
            </section>
          )}
          {screen === 'home' && !focusRequested && (
            <HomeScreen
              selectedTopics={selectedTopics}
              onToggleTopic={toggleTopic}
              selectedDifficulties={selectedDifficulties}
              onToggleDifficulty={toggleDifficulty}
              selectedField={selectedField}
              onSelectField={setSelectedField}
              onUseAllTopics={useAllTopics}
              onStart={startQuiz}
              displayName={profile?.display_name ?? null}
              onSignOut={user ? signOut : undefined}
            />
          )}

          {screen === 'quiz' && state.loading && (
            <div className="flex min-h-64 items-center justify-center py-20" role="status" aria-live="polite">
              <div className="w-full max-w-xs text-center space-y-4">
                <div className="mx-auto h-10 w-10 rounded-full border-2 border-border border-t-primary animate-spin" aria-hidden="true" />
                <p className="text-muted-foreground">
                  {state.loadingProgress && state.loadingProgress.total > 1
                    ? t('quiz.loadingProgress', state.loadingProgress)
                    : t('quiz.loading')}
                </p>
                <progress
                  className="h-1.5 w-full overflow-hidden rounded-full accent-primary"
                  value={state.loadingProgress?.loaded ?? 0}
                  max={state.loadingProgress?.total ?? 1}
                />
              </div>
            </div>
          )}

          {screen === 'quiz' && state.loadError && (
            <div className="flex min-h-64 items-center justify-center py-20" role="alert">
              <div className="max-w-sm text-center space-y-4">
                <h1 className="text-xl font-display font-bold text-foreground">{t('quiz.loadError')}</h1>
                <p className="text-sm text-muted-foreground">{t('quiz.loadErrorDetail')}</p>
                <div className="flex justify-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => diagnosticJourney ? navigate(APP_PATHS.learn) : setScreen('home')}
                  >
                    {t('quiz.backToSetup')}
                  </Button>
                  <Button onClick={diagnosticJourney ? startJourneyDiagnostic : focus ? startFocused : startQuiz}>
                    {t('quiz.retry')}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {screen === 'quiz' && !state.loading && !state.loadError && !currentQuestion && !state.isFinished && focusRequested && (
            <section className="space-y-3 rounded-2xl border border-border bg-card p-5" role="status"><h2 className="font-bold">No primary-tagged questions available</h2><p className="text-sm text-muted-foreground">No broader topic questions were substituted. Try another concept or return to standard practice.</p><Button onClick={leaveFocus}>Standard practice</Button></section>
          )}
          {screen === 'quiz' && !state.loading && currentQuestion && (
            <div className="max-w-lg mx-auto">
              {focus && <p className="mb-3 text-center text-xs font-bold text-primary">Focused practice · {focus.concept.label}</p>}
              {diagnosticJourney && (
                <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  Placement diagnostic · {diagnosticJourney.label}
                </p>
              )}
              <QuizScreen
                question={currentQuestion}
                currentIndex={state.currentIndex}
                totalQuestions={totalQuestions}
                score={state.score}
                difficulties={selectedDifficulties}
                streak={state.streak}
                timerFraction={fraction}
                timeLeft={timeLeft}
                onAnswer={answer}
                onEliminate={eliminateOptions}
                onNext={handleNext}
                onSkip={handleSkip}
                onEndQuiz={handleEndQuiz}
                onSessionUpdate={handleSessionUpdate}
                timeoutRef={timeoutRef}
              />
            </div>
          )}

          {screen === 'results' && (
            <div className="max-w-lg mx-auto">
              {focus&&<p className="mb-4 text-center text-sm font-semibold text-primary">Focused practice · {focus.concept.label}</p>}
              <QuizResults
                score={state.score}
                totalAnswered={state.totalAnswered}
                correctAnswered={state.correctAnswered}
                bestStreak={state.bestStreak}
                topicBreakdown={state.topicBreakdown}
                difficultyBreakdown={state.difficultyBreakdown}
                difficulties={selectedDifficulties}
                missedQuestions={state.missedQuestions}
                skippedQuestions={state.skippedQuestions}
                onRestart={diagnosticJourney ? startJourneyDiagnostic : startQuiz}
                onPracticeUnresolved={diagnosticJourney || focusRequested ? undefined : handlePracticeUnresolved}
                onNewTopics={
                  diagnosticJourney
                    ? () => navigate(APP_PATHS.learn)
                    : focusRequested ? leaveFocus : () => setScreen('home')
                }
                diagnosticJourneyId={diagnosticJourney?.id}
              />
            </div>
          )}
        </AnimatePresence>
        </Suspense>
      </main>

    </SiteShell>
  );
};

export default Index;
