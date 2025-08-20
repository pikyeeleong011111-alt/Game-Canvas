import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = {
  "Company & Background": {
    "How many years has Megah5 Games been operating?":
      "Megah5 Games has been serving players for several years with a strong presence across Asia and the Pacific, including Papua New Guinea.",
    "Is Megah5 available in Papua New Guinea?":
      "Yes, Megah5 offers localized services in Papua New Guinea with trusted local partners.",
    "What kind of games does Megah5 provide?":
      "Popular slots, fishing games, card games, and live casino entertainment.",
    "Does Megah5 hold a legal gaming license?":
      "Yes, Megah5 operates under internationally recognized licenses to ensure fair and secure gameplay.",
  },
  "Deposits & Withdrawals": {
    "What deposit methods are available in PNG?":
      "Players can deposit via local bank transfers, e-wallets, and international payment options.",
    "How fast are withdrawals?":
      "Withdrawals are processed within 5–30 minutes. Local banks may take 1–2 business days.",
    "Can I deposit and withdraw in Papua New Guinea Kina (PGK)?":
      "Yes, PGK is fully supported for deposits and withdrawals.",
    "What is the minimum deposit and withdrawal amount?":
      "Minimum deposit starts from 10 PGK, and minimum withdrawal is 50 PGK.",
  },
  "Customer Support": {
    "Does Megah5 provide customer support for PNG players?":
      "Yes, support is available in English with localized assistance for PNG players.",
    "What are the customer support hours?":
      "24/7 support via Live Chat, WhatsApp, and Email.",
    "Does Megah5 promote responsible gaming?":
      "Yes, Megah5 has responsible gaming policies, including deposit limits and self-exclusion options.",
    "Who should I contact if I face issues with deposits or withdrawals?":
      "You can reach the online support team or contact authorized local agents.",
  },
  "Partnerships & Promotions": {
    "Does Megah5 partner with businesses in Papua New Guinea?":
      "Yes, Megah5 collaborates with local agents, merchants, and marketing partners.",
    "Can I become a Megah5 agent in PNG?":
      "Absolutely. Megah5 offers affiliate and agent programs with weekly commission payouts.",
    "Which payment providers does Megah5 work with?":
      "Local PNG banks, international payment gateways, and e-wallet providers.",
    "Is there a referral program?":
      "Yes, players can earn bonuses by inviting friends to join Megah5.",
  },
  "Gameplay & Experience": {
    "Can I play Megah5 games on mobile?":
      "Yes, Megah5 is available on Android APK and iOS web versions for mobile play.",
    "Do I need to download the app?":
      "Players can either download the Megah5 app or play directly through the website.",
    "Are the games fair?":
      "Yes, all games are powered by RNG (Random Number Generator) technology to ensure fairness.",
    "What promotions are available for PNG players?":
      "Welcome bonuses, deposit rebates, seasonal events, and exclusive rewards for PNG users.",
  },
};

export function Faq() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
          Frequently Asked Questions
        </h2>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Have questions? We have answers.
        </p>
      </div>
      <div className="w-full max-w-4xl mx-auto text-left pt-12">
        {Object.entries(faqData).map(([category, qa]) => (
          <div key={category} className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 font-headline">{category}</h3>
            <Accordion type="single" collapsible className="w-full">
              {Object.entries(qa).map(([question, answer], index) => (
                <AccordionItem value={`item-${category}-${index}`} key={index}>
                  <AccordionTrigger>{question}</AccordionTrigger>
                  <AccordionContent>{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
