import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StarRating } from '@/components/ui/StarRating';

const sampleReviews = [
  { name: 'Anele', text: "Best trainers and great atmosphere. I've never felt more supported on my fitness journey!", stars: 5 },
  { name: 'Sipho', text: 'I reached my weight loss goals here — the team is friendly, knowledgeable, and always pushing me to be better.', stars: 5 },
  { name: 'Lebo', text: 'A motivating, clean, and well-equipped facility. The classes are challenging but fun.', stars: 4 },
];

export default function Reviews() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>What Our Members Say</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sampleReviews.map((review, i) => (
            <div key={i} className="rounded-lg border p-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="font-semibold text-lg">{review.name}</p>
                <StarRating rating={review.stars} />
              </div>
              <p className="mt-2 text-muted-foreground">"{review.text}"</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
