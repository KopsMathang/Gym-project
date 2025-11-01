'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

import { generateMotivationalQuote } from '@/ai/flows/personalized-motivational-quote';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const fitnessGoals = [
  { value: 'lose weight', label: 'Lose Weight' },
  { value: 'gain muscle', label: 'Gain Muscle' },
  { value: 'improve endurance', label: 'Improve Endurance' },
  { value: 'run a marathon', label: 'Run a Marathon' },
  { value: 'live a healthier lifestyle', label: 'Live Healthier' },
];

export default function MotivationalQuote() {
  const [selectedGoal, setSelectedGoal] = useState('');
  const [quote, setQuote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateQuote = async () => {
    if (!selectedGoal) {
      toast({
        title: 'Select a Goal',
        description: 'Please choose a fitness goal first.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setQuote('');

    try {
      const result = await generateMotivationalQuote({ fitnessGoal: selectedGoal });
      if (result.quote) {
        setQuote(result.quote);
      } else {
        throw new Error('Failed to generate quote.');
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Could not generate a quote. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Daily Motivation</CardTitle>
        <CardDescription>Select your goal and get a personalized quote to keep you going.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Select onValueChange={setSelectedGoal} value={selectedGoal}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="What's your fitness goal?" />
            </SelectTrigger>
            <SelectContent>
              {fitnessGoals.map((goal) => (
                <SelectItem key={goal.value} value={goal.value}>
                  {goal.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleGenerateQuote} disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
            <span className="ml-2">Generate</span>
          </Button>
        </div>

        {(isLoading || quote) && (
          <div className="mt-4 rounded-lg border bg-muted/50 p-6 text-center">
            {isLoading ? (
              <div className="flex justify-center items-center">
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                <span>Generating your inspiration...</span>
              </div>
            ) : (
              <blockquote className="text-xl font-semibold italic text-foreground">
                "{quote}"
              </blockquote>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
