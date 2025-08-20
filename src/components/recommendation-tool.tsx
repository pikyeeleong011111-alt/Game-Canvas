"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { getRecommendations } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  recommendations: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? "Analyzing..." : "Get Recommendations"}
    </Button>
  );
}

export function RecommendationTool() {
  const [state, formAction] = useActionState(getRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error && (typeof state.error === 'string' || (typeof state.error === 'object' && (state.error.playingHistory || state.error.preferences)))) {
      const errorMessages = typeof state.error === 'string'
        ? state.error
        : [...(state.error.playingHistory || []), ...(state.error.preferences || [])].join("\n");

      if(errorMessages) {
        toast({
          variant: "destructive",
          title: "An error occurred",
          description: errorMessages,
        });
      }
    }
  }, [state.error, toast]);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
          AI Powered
        </div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
          Personalized Recommendations
        </h2>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Tell us what you like, and our AI will suggest games you'll love.
        </p>
      </div>

      <Card className="w-full max-w-2xl text-left">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Find Your Next Game</CardTitle>
            <CardDescription>
              Enter games you've enjoyed and your preferences.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="playingHistory">Games I've enjoyed playing</Label>
              <Textarea
                id="playingHistory"
                name="playingHistory"
                placeholder="e.g., Stardew Valley, Hades, Portal 2"
                required
              />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="preferences">My preferences</Label>
              <Textarea
                id="preferences"
                name="preferences"
                placeholder="e.g., I love strategy games with deep stories, but I dislike fast-paced shooters."
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.recommendations && (
        <Alert className="max-w-2xl w-full mt-8 text-left">
          <Lightbulb className="h-4 w-4 text-accent" />
          <AlertTitle className="font-headline">Here are your recommendations!</AlertTitle>
          <AlertDescription>
            <p className="whitespace-pre-line">{state.recommendations}</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
