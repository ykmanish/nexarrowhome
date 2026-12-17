import Hero from "@/components/newone/Hero";
import {
  Cta,
  Pricing,
  Process,
  Promises,
  Questions,
  Safeguards,
  Services,
  StackStrip,
  UseCases,
} from "@/components/newone/sections";

/**
 * The /newone home page, after the reference: forest hero with the phone and
 * card fan, the stack strip, the services as tabs, the use-case rail, then
 * the figures we commit to, the process, safeguards, pricing, questions and
 * a closing call to action.
 */
export default function NewOneHome() {
  return (
    <>
      <Hero />
      <StackStrip />
      <Services />
      <UseCases />
      <Promises />
      <Process />
      <Safeguards />
      <Pricing />
      <Questions />
      <Cta />
    </>
  );
}
