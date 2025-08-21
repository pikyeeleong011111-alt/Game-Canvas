import Image from "next/image";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
              About MEGAH5
            </h1>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
              Your Premier Destination for Online Gaming in Papua New Guinea.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-16 items-center">
            <div>
              <Image
                src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755755168/raw_kmonc1.png"
                width={600}
                height={400}
                alt="Our Mission"
                className="rounded-lg shadow-lg"
                data-ai-hint="gaming community"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight font-headline">Our Mission</h2>
              <p className="text-muted-foreground">
                At MEGAH5, our mission is to deliver an unparalleled gaming experience by offering a diverse portfolio of high-quality, fair, and engaging games. We are committed to creating a secure and responsible gaming environment for our players in Papua New Guinea, backed by localized support and exciting rewards. We aim to be the leading entertainment provider that understands and caters to the unique preferences of our community.
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-16 items-center">
             <div className="space-y-4 md:order-2">
              <h2 className="text-3xl font-bold tracking-tight font-headline">Our Vision</h2>
              <p className="text-muted-foreground">
                Our vision is to build a vibrant and thriving gaming ecosystem in the Asia-Pacific region, with a special focus on empowering local communities in Papua New Guinea. We strive to innovate continuously, leverage cutting-edge technology, and foster strong partnerships to bring world-class entertainment and create lasting value for our players, partners, and stakeholders.
              </p>
            </div>
            <div className="md:order-1">
              <Image
                src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755755355/raw_jqi6wf.png"
                width={600}
                height={400}
                alt="Our Vision"
                className="rounded-lg shadow-lg"
                data-ai-hint="digital future"
              />
            </div>
          </div>

          <div className="text-center space-y-8">
            <h2 className="text-3xl font-bold tracking-tight font-headline">Meet Our Team</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center space-y-2">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755755698/raw_pkwpbb.png" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">John Doe</h3>
                <p className="text-sm text-muted-foreground">CEO & Founder</p>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755755717/raw_oxd0cc.png" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">Jane Smith</h3>
                <p className="text-sm text-muted-foreground">Head of Gaming</p>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755756035/raw_mnchph.png" />
                  <AvatarFallback>MP</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">Michael Page</h3>
                <p className="text-sm text-muted-foreground">Lead Developer</p>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755756165/raw_gfctoe.png" />
                  <AvatarFallback>SA</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">Sarah Adams</h3>
                <p className="text-sm text-muted-foreground">Marketing Director</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
