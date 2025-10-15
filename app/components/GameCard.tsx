import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function GameCard({
  title,
  link,
}: {
  title: string;
  link: string;
}) {
  return (
    <Card className="p-6">
      <CardContent className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <Link href={link}>
          <Button>Start</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
