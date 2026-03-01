'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import api from '@/lib/api';
import { 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Target,
  BarChart,
  Trophy,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/Input';
import { AIAdvisorCard } from '@/components/dashboard/AIAdvisorCard';

export default function ReadinessPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await api.get('/readiness/questions');
        setQuestions(res.data);
      } catch (err) {
        console.error('Failed to fetch readiness questions:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
    if (currentIdx < questions.length - 1) {
      setTimeout(() => setCurrentIdx(currentIdx + 1), 300);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await api.post('/readiness/calculate', {
        productName: 'General Export',
        answers: Object.entries(answers).map(([qId, val]) => ({
          questionId: qId,
          answer: val
        }))
      });
      setResult(res.data);
    } catch (err) {
      console.error('Failed to calculate readiness:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <ShieldCheck className="h-10 w-10 text-primary animate-pulse" />
    </div>
  );

  if (result) return (
    <div className="max-w-3xl mx-auto py-8 space-y-8">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <Card className="border-none shadow-premium overflow-hidden">
          <div className="bg-primary p-8 text-white text-center">
            <Trophy className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-3xl font-display font-bold mb-2">Assessment Complete!</h1>
            <p className="text-primary-foreground/80">Here is your Export Readiness Profile</p>
          </div>
          <CardContent className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-around gap-8">
              <div className="text-center">
                <div className="text-6xl font-display font-bold text-primary mb-2">{Math.round(result.percentage)}%</div>
                <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Overall Score</div>
              </div>
              <div className="h-px md:h-20 w-full md:w-px bg-slate-200" />
              <div className="text-center md:text-left">
                <div className="text-xl font-bold mb-1">Status: {result.status}</div>
                <p className="text-sm text-muted-foreground">{result.status === 'READY' ? 'You have a solid foundation to start exporting.' : 'Some areas need attention before your first shipment.'}</p>
              </div>
            </div>

            {/* AI Advisor Insights */}
            <div className="space-y-4">
              <AIAdvisorCard 
                type="readiness" 
                insights={result.aiInsights} 
                loading={isSubmitting}
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-bold flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" /> Recommended Actions
              </h3>
              <div className="grid gap-3">
                {JSON.parse(result.actionItems || "[]").map((item: any, i: number) => (
                  <div key={i} className="flex gap-3 p-4 rounded-xl bg-slate-50 text-sm border border-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                    <div className="space-y-1">
                      <div className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">{item.category}</div>
                      <div className="text-slate-600 font-medium">{item.message || item}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1" onClick={() => { setResult(null); setAnswers({}); setCurrentIdx(0); }}>
                Retake Assessment
              </Button>
              <Button variant="outline" className="flex-1">
                Download Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  const currentQuestion = questions[currentIdx];
  const progress = ((currentIdx) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8 space-y-4">
        <div className="flex items-center justify-between text-sm font-medium">
          <span className="text-primary">Question {currentIdx + 1} of {questions.length}</span>
          <span className="text-muted-foreground">{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-none shadow-premium">
            <CardHeader className="pb-4">
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">{currentQuestion.category}</div>
              <CardTitle className="text-2xl font-display text-slate-900">{currentQuestion.question}</CardTitle>
              {currentQuestion.helpText && (
                <CardDescription className="flex items-center gap-2 pt-2 text-slate-500">
                  <HelpCircle className="h-4 w-4 text-primary" /> {currentQuestion.helpText}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {currentQuestion.questionType === 'YES_NO' ? (
                <div className="grid grid-cols-2 gap-4">
                  {['YES', 'NO'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswer(currentQuestion.id, option)}
                      className={cn(
                        "h-20 rounded-xl border-2 font-bold text-lg transition-all",
                        answers[currentQuestion.id] === option 
                          ? "border-primary bg-primary/10 text-primary shadow-inner" 
                          : "border-slate-300 hover:border-slate-400 text-slate-900 bg-slate-50"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              ) : currentQuestion.questionType === 'MULTIPLE_CHOICE' ? (
                <div className="space-y-3">
                  {JSON.parse(currentQuestion.options || "[]").map((option: any, index: number) => {
                    const label = typeof option === 'string' ? option : option.label;
                    const value = typeof option === 'string' ? option : option.value;
                    
                    return (
                      <button
                        key={`${value}-${index}`}
                        onClick={() => handleAnswer(currentQuestion.id, value)}
                        className={cn(
                          "w-full p-4 rounded-xl border-2 text-left transition-all",
                          answers[currentQuestion.id] === value 
                            ? "border-primary bg-primary/10 text-primary shadow-inner" 
                            : "border-slate-300 hover:border-slate-400 text-slate-900 bg-slate-50"
                        )}
                      >
                        <div className="font-bold">{label}</div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <Input 
                  placeholder="Your answer..."
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: e.target.value })}
                />
              )}
            </CardContent>
            <CardFooter className="flex justify-between border-t py-4 pt-6">
              <Button 
                variant="ghost" 
                size="sm" 
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(currentIdx - 1)}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              {currentIdx === questions.length - 1 ? (
                <Button 
                  size="sm" 
                  disabled={!answers[currentQuestion.id]}
                  onClick={handleSubmit}
                  isLoading={isSubmitting}
                >
                  See Results <BarChart className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button 
                  size="sm" 
                  disabled={!answers[currentQuestion.id]}
                  onClick={() => setCurrentIdx(currentIdx + 1)}
                >
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
