import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card";

export function CardDemo() {
  return (
    <Card className="max-w-sm">
      <img
        src="/nike-shoe.avif"
        alt="Nike Air Max Metro shoe"
        className="aspect-video w-full object-cover grayscale dark:brightness-80"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction>
        <CardTitle>Nike Air Max Metro</CardTitle>
        <CardDescription>
          City life is calling and this Air Max answers crafted with a durable outsole pattern
          that's built to take on the streets.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full">Add to cart</Button>
      </CardFooter>
    </Card>
  );
}
