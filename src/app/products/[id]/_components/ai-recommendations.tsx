'use client';

import { useState, useEffect } from 'react';
import { aiShoeRecommendation } from '@/ai/flows/ai-shoe-recommendation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface AiRecommendationsProps {
  shoeDescription: string;
}

export default function AiRecommendations({
  shoeDescription,
}: AiRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        setError(null);
        const result = await aiShoeRecommendation({ shoeDescription });
        setRecommendations(result.recommendations);
      } catch (err) {
        setError('Could not fetch recommendations at this time.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, [shoeDescription]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          You Might Also Like
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-6 w-3/4" />
              </div>
            ))}
          </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {!loading && !error && (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {recommendations.map((rec, index) => (
              <li key={index} className="rounded-lg bg-card p-4 text-center">
                <p className="font-semibold">{rec}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
