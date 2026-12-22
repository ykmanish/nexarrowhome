import { paths } from "@/lib/routes";
import { Button } from "@/components/site/ui";
import PageHero from "./PageHero";

/** 404: the ball is out. Said briefly, with the ways back. */
export default function NotFoundView() {
  return (
    <PageHero
      ground="blue"
      sprite="ball"
      lead="404, this one"
      tail="went out of court."
      intro="The link may be old, or the page has moved. Everything we do is still one click away."
    >
      <Button href={paths.home} variant="white">
        Back to the start
      </Button>
      <Button href={paths.services} variant="ghost">
        See our services
      </Button>
      <Button href={paths.contact} variant="ghost">
        Contact
      </Button>
    </PageHero>
  );
}
