import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BlogSection } from "@/components/landing/BlogSection";
import { AppCTASection } from "@/components/landing/AppCTASection";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";

const blogPosts = {
  "doorstep-repair": {
    title: "Doorstep Mobile Repair in Gurugram: Fast, Transparent, and Done in Front of You",
    image: "/placeholders/repair.png",
    content: (
      <div className="">
        <p>If you’ve ever had a cracked screen or a dying battery, you know the drill. Visit a repair shop. Leave your phone behind. Wait. Hope your data stays safe.</p>
        <p>Here’s the thing. It doesn’t have to work like that anymore.</p>
        <p><strong>Mobilefixed</strong> is India’s fastest doorstep repair company, offering 60-minute mobile repairs at your home or office in Gurugram. No store visits. No guesswork. No disappearing devices.</p>
        <p>Let’s break down what doorstep repair actually means and how Mobilefixed does it differently.</p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4">What Is Doorstep Mobile Repair?</h2>
        <p>Doorstep repair means exactly what it sounds like.</p>
        <p>A trained technician comes to your location with all the required tools and parts. The repair is done right in front of you, on your table, at your home or workplace.</p>
        <p>You can see:</p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>The phone being opened</li>
          <li>The old part being removed</li>
          <li>The new tested part being installed</li>
          <li>The final quality checks</li>
        </ul>
        <p className="mt-4">There’s no backroom. No “come tomorrow.” No uncertainty about what was changed.</p>
        <p>For most common issues, your phone is repaired and handed back within 60 minutes.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">What Mobilefixed Repairs at Your Doorstep in Gurugram</h2>
        <p>We handle most premium smartphone issues, including:</p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>Cracked screen replacement</li>
          <li>Battery replacement</li>
          <li>Charging issues</li>
          <li>Back glass replacement</li>
          <li>Speaker and receiver problems</li>
          <li>Camera issues</li>
        </ul>
        <p className="mt-4">Our focus is on Apple devices and premium smartphones, repaired by experienced technicians who do this every day.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">When Does a Phone Need to Be Picked Up?</h2>
        <p>Not every issue can be fixed on a table.</p>
        <p>Some complex problems require lab-level diagnosis, including:</p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>Dead phones that don’t power on</li>
          <li>Motherboard-level faults</li>
          <li>Water-damaged devices</li>
          <li>Major internal short circuits</li>
        </ul>
        <p className="mt-4">In these cases, the device may need to be picked up.</p>
        <p>But here’s what makes the process different.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Our QC Process Before Pickup</h2>
        <p>Before any device leaves your hands, we follow a structured quality check process.</p>
        <h3 className="text-xl font-semibold mt-6 mb-2">1. Pre-Repair QC Form</h3>
        <p>We fill out a detailed QC checklist with you. This includes:</p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>Screen functionality test</li>
          <li>Touch test</li>
          <li>Camera check</li>
          <li>Speaker and microphone test</li>
          <li>Face ID / fingerprint test</li>
          <li>Physical condition documentation</li>
        </ul>
        <h3 className="text-xl font-semibold mt-6 mb-2">2. Diagnostic Testing Devices</h3>
        <p>We use professional testing tools to verify display health, touch sensitivity, and sensor performance. Everything is documented before pickup.</p>
        <p>This ensures full transparency. When you get your phone back, it’s tested again against the same checklist.</p>
        <p>No surprises. No disputes.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why Mobilefixed Is Different</h2>
        <p>There are many repair options in Gurugram. But here’s what sets Mobilefixed apart.</p>
        <ol className="list-decimal pl-5 space-y-4 mt-4">
          <li><strong>India’s Fastest Doorstep Repair Company:</strong> We specialize in 60-minute doorstep service. Speed is built into our operations, not an afterthought.</li>
          <li><strong>Repairs Done in Front of You:</strong> We don’t take your phone to a hidden workshop for basic repairs. You see the entire process.</li>
          <li><strong>Tested and Verified Parts:</strong> We use rigorously tested parts to ensure performance and longevity. Every part goes through quality checks before installation.</li>
          <li><strong>Experienced Technicians:</strong> Our technicians are trained, experienced, and specialize in premium devices. They follow structured SOPs, not shortcuts.</li>
          <li><strong>1-Year Warranty:</strong> We stand behind our repairs with warranty support. That’s confidence in quality.</li>
        </ol>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why Gurugram Customers Prefer Doorstep Repair</h2>
        <p>Gurugram moves fast. Office hours are long. Traffic is unpredictable. Doorstep repair saves travel time, waiting time, and the risk of being without your phone for days. Whether you’re in DLF, Sohna Road, Golf Course Road, or any major sector in Gurugram, Mobilefixed brings the repair shop to you.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Is Doorstep Repair Safe?</h2>
        <p>Yes. And in many cases, it’s safer. You don’t lose control of your device, your data stays with you, and you see exactly what is being changed. Transparency builds trust. That’s the whole point.</p>

        <div className="bg-brand/5 border border-brand/10 rounded-2xl p-8 mt-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Book a Doorstep Repair in Gurugram</h2>
          <p className="mb-6">If your phone screen is cracked, battery draining fast, or charging port acting up, you don’t need to step out.</p>
          <p className="mb-4">Book a repair with Mobilefixed and get your device fixed at your doorstep in 60 minutes.</p>
          <p className="font-bold text-brand text-lg">Fast. Transparent. Done in front of you.</p>
          <p className="mt-2 text-slate-500">That’s how phone repair should work.</p>
        </div>
      </div>
    )
  },
  "cracked-screen": {
    title: "Cracked Phone Screen Repair in Gurugram: Glass Change vs Display Replacement Explained",
    image: "/placeholders/Crackedscreen.png",
    content: (
      <div className="">
        <p>A cracked phone screen is the most common smartphone problem today. One drop. One slip from the sofa. And suddenly your device looks damaged.</p>
        <p>But here’s what most people don’t realize: <strong>Not every cracked screen needs a full display replacement.</strong></p>
        <p>Depending on the damage, you may only need a screen glass change. In other cases, you’ll need a complete display replacement.</p>
        <p>If you're looking for fast, professional cracked screen repair in Gurugram, this guide will help you understand the difference and choose the right solution.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">What Happens When a Phone Screen Cracks?</h2>
        <p>Modern smartphones have multiple layers: Outer protective glass, Touch layer (digitizer), and Display panel (OLED or LCD). When your phone falls, the outer glass usually absorbs the impact. But sometimes the internal display panel also gets damaged.</p>
        <p>The type of damage decides the type of repair.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Type 1: Screen Glass Change (Only Glass Is Broken)</h2>
        <h3 className="text-xl font-semibold mt-6 mb-2">When is Glass Change Possible?</h3>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>The display shows properly</li>
          <li>There are no black spots or lines</li>
          <li>Touch is working perfectly</li>
          <li>Colors look normal</li>
          <li>No flickering</li>
        </ul>
        <p className="mt-4"><strong>How Is it Done?</strong> Glass change is a technical process. Broken glass is separated using specialized machines in a controlled environment. A new glass layer is laminated onto the original display. Because this requires lab-level tools and dust-free conditions, the device needs to be picked up.</p>
        <p><strong>Time Required:</strong> ~2 hours (requires pickup and drop).</p>
        <p>Glass change is usually more cost-effective than full display replacement since the original display panel is retained.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Type 2: Display Replacement (Full Screen Replacement)</h2>
        <h3 className="text-xl font-semibold mt-6 mb-2">When is Display Replacement Required?</h3>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>Black patches on the screen</li>
          <li>Green or pink lines are visible</li>
          <li>Half the screen is not working</li>
          <li>Touch is unresponsive</li>
          <li>Screen flickers</li>
          <li>Display is completely blank</li>
        </ul>
        <p className="mt-4"><strong>How Is it Done?</strong> In a display replacement, the entire screen unit is replaced with a new tested assembly. Completed in 60 minutes at your doorstep.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Glass Change vs Display Replacement</h2>
        <div className="overflow-x-auto mt-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-3 text-left font-bold">Feature</th>
                <th className="p-3 text-left font-bold">Glass Change</th>
                <th className="p-3 text-left font-bold">Display Replacement</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="p-3">What gets replaced</td>
                <td className="p-3">Only outer glass</td>
                <td className="p-3">Full screen assembly</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="p-3">Pickup required</td>
                <td className="p-3">Yes</td>
                <td className="p-3">No</td>
              </tr>
              <tr>
                <td className="p-3">Repair time</td>
                <td className="p-3">~2 hours</td>
                <td className="p-3">~60 minutes</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">How Mobilefixed Repairs Cracked Screens in Gurugram</h2>
        <p>Mobilefixed provides professional cracked screen repair across Gurugram. Here’s how we do it differently:</p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li><strong>Proper Diagnosis:</strong> Our technicians first inspect your phone to determine whether glass change is possible. We don’t upsell. We recommend what your device actually needs.</li>
          <li><strong>60-Minute Doorstep Service:</strong> For full display replacements, completed at your home or office.</li>
          <li><strong>Professional Glass Change:</strong> Done with secure pickup and 2-hour turnaround.</li>
          <li><strong>Tested Parts:</strong> We use quality-tested parts and trained technicians.</li>
          <li><strong>Post-Repair Quality Check:</strong> Every device goes through functionality tests including touch, display clarity, camera, speakers, and Face ID.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">Should You Repair Immediately?</h2>
        <p>Yes. Cracks spread, dust/moisture enters, and touch sensitivity worsens. Delaying repair often leads to more expensive damage later. Either way, professional diagnosis is the first step.</p>
        
        <p className="mt-8 font-bold text-center text-brand">Book your cracked screen repair with Mobilefixed and get your device fixed the right way.</p>
      </div>
    )
  },
  "battery-drain": {
    title: "Phone Battery Draining Fast? Here’s What It Really Means (And When You Need a Battery Replacement)",
    image: "/placeholders/Battery.png",
    content: (
      <div className="">
        <p>If your phone battery is draining quickly, you’re not alone. It’s one of the most common issues smartphone users face, especially after 1–2 years of usage.</p>
        <div className="bg-slate-50 p-6 rounded-2xl my-6 italic text-slate-700">
          <p className="mb-2">You charge it to 100%.</p>
          <p className="mb-2">Within a few hours, it’s down to 40%.</p>
          <p className="mb-0">Or worse, it drops from 20% to 5% in minutes.</p>
        </div>
        <p>Let’s break down why this happens, when a battery change is required in an iPhone, and what your options look like.</p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4">Why Is Your Phone Battery Draining Fast?</h2>
        <ol className="list-decimal pl-5 space-y-4 mt-4">
          <li><strong>Battery Health Degradation:</strong> After 500–800 charge cycles, capacity drops noticeably. If your iPhone battery health is below 80%, performance will reduce significantly.</li>
          <li><strong>Background Activity:</strong> Apps constantly using power (Social media, navigation, gaming).</li>
          <li><strong>Software Updates:</strong> Temporary indexing drain after major iOS updates.</li>
          <li><strong>Overheating:</strong> Heat accelerates wear. Using your phone while charging can damage battery cells.</li>
          <li><strong>Charging Habits:</strong> Frequent deep discharges (0%) reduce long-term capacity.</li>
        </ol>

        <h2 className="text-2xl font-bold mt-8 mb-4">When Is Battery Change Required in iPhone?</h2>
        <h3 className="text-xl font-semibold mt-6 mb-2">Signs You Need a Replacement</h3>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>Battery health below 80%</li>
          <li>Phone shutting down unexpectedly (even at 20-30%)</li>
          <li>Sudden percentage drops</li>
          <li>Device heating abnormally</li>
          <li>“Service” message in settings</li>
          <li>Backup lasting less than half a day</li>
        </ul>
        <p className="mt-4">Replacing the battery restores performance and backup.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">What Kind of Phone Batteries Exist?</h2>
        <ol className="list-decimal pl-5 space-y-4 mt-4">
          <li><strong>OEM Battery:</strong> Made to match original specifications in terms of capacity and safety.</li>
          <li><strong>High-Quality Compatible:</strong> Manufactured to meet similar performance standards.</li>
        </ol>
        <p className="mt-4">At <strong>Mobilefixed</strong>, we use tested batteries that meet strict performance and safety standards.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">“Used Part” vs “Unknown Part” Message After Replacement</h2>
        <p>Apple software links the battery to the logic board. When a battery is replaced, the system may display a notification stating that the battery cannot be verified as original.</p>
        <p><strong>This does not mean the battery is faulty.</strong> It is a software-level message related to pairing, not performance. In both cases, performance is stable and safety is maintained.</p>
        <p><strong>Can this message be removed?</strong> Yes. If the customer is comfortable with data wiping, the device can be reset and reconfigured to remove this notification. We always proceed only with consent. Transparency comes first.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Warranty on Battery Replacement</h2>
        <p>Our warranty covers manufacturing defects, abnormal swelling, and premature performance drops. If you notice any issue, just contact our support team with your invoice to schedule a check. Simple. No back-and-forth.</p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4">How Mobilefixed Handles Battery Replacement in Gurugram</h2>
        <p>Battery replacement is done at your doorstep in ~60 minutes. The process includes opening with proper tools, removal of degraded battery, installation of tested battery, and adhesive sealing. Everything is done in front of you.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Should You Replace Your Battery or Upgrade Your Phone?</h2>
        <p>If your phone works fine but battery drains fast, replacing the battery is far more cost-effective. A fresh battery can restore full-day backup and extend device life by 1–2 years.</p>
        
        <p className="mt-8 font-bold text-lg text-brand text-center">Phone Battery Draining in Gurugram? Mobilefixed is the fix. Done in front of you.</p>
      </div>
    )
  },
  "gasket-critical": {
    title: "Why Gasket Is Critical in Phone Repairs (And Why Most Doorstep Repairs Skip It)",
    image: "/placeholders/gasket.png",
    content: (
      <div className="">
        <p>When people think about phone repair, they think about screens or batteries. Almost nobody talks about the <strong>gasket</strong>. But if it isn't installed properly, your phone silently loses protection. And that’s where most low-cost repairs cut corners.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">What Is a Gasket in a Smartphone?</h2>
        <p>A gasket is a precision adhesive sealing layer between the display and the frame. It acts as a dust barrier, moisture barrier, and structural stabilizer. In water-resistant phones, this seal is critical. When your phone is opened, the original gasket gets disturbed; if it’s not replaced, your phone is no longer sealed.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why Is Gasket So Important?</h2>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li><strong>Prevents Dust:</strong> Particles can't settle on lenses or motherboards.</li>
          <li><strong>Moisture Protection:</strong> Reduces risk of corrosion from splashes or humidity.</li>
          <li><strong>Structural Fit:</strong> Prevents display lifting from the frame.</li>
          <li><strong>Impact Resistance:</strong> Absorbs micro-shocks.</li>
        </ul>
        <p className="mt-4">Skipping the gasket may not show immediate damage, but months later, problems like camera fogging or corrosion begin. It’s that simple.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why Most Doorstep Repairs Skip It</h2>
        <p>Many providers skip it because it adds time, requires precision cleaning, and increases material cost. They rely on basic glue, which compromises protection.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">How Mobilefixed Uses Gasket in Doorstep Repairs</h2>
        <ol className="list-decimal pl-5 space-y-4 mt-4">
          <li><strong>Frame Cleaning:</strong> Complete removal of old adhesive for a clean bond.</li>
          <li><strong>Precision Application:</strong> Fresh gasket applied according to the specific device model.</li>
          <li><strong>Alignment:</strong> Careful placement to avoid pressure points.</li>
          <li><strong>Controlled Closure:</strong> Uniform bonding compression technique.</li>
        </ol>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why This Makes Mobilefixed Different</h2>
        <p>Mobilefixed is currently the only doorstep repair company that systematically uses gasket sealing as standard practice. We don't just replace the part; we restore the structure. That’s the difference between a temporary fix and a professional repair.</p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4">Does Using a Gasket Make the Phone Waterproof Again?</h2>
        <p>Once a phone is opened, original factory-level waterproofing cannot be fully restored. However, proper gasket sealing significantly improves dust resistance and structural integrity. Skipping it almost guarantees reduced protection.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Why It Matters More for Premium Phones</h2>
        <p>Premium smartphones are tightly sealed devices. A poorly sealed repair can lead to fogging, speaker issues, or motherboard damage. Using a gasket minimizes these risks.</p>

        <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-100">
          <h3 className="text-xl font-bold text-slate-900 mb-2">The Bottom Line</h3>
          <p className="text-slate-600">If your phone is being opened, ask one simple question: <strong>Will you replace the gasket?</strong> At Mobilefixed, gasket installation is not optional. It’s standard practice, because a proper repair is about how you close the phone back up.</p>
        </div>
      </div>
    )
  }
};

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero Section with Breadcrumbs */}
        <div className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 bg-[linear-gradient(to_bottom,var(--brand-soft),#ffffff)]">
          <Container>
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <Link 
                  href="/#blogs" 
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-2 transition-colors group"
                >
                  <svg className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Articles
                </Link>

                <nav className="hidden sm:flex text-sm font-medium text-slate-500" aria-label="Breadcrumb">
                  <ol className="flex items-center space-x-2">
                    <li>
                      <Link href="/" className="hover:text-brand transition-colors">Home</Link>
                    </li>
                    <li className="flex items-center space-x-2">
                      <svg className="h-5 w-5 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" />
                      </svg>
                      <span className="text-brand font-semibold truncate max-w-[150px] sm:max-w-none">Article</span>
                    </li>
                  </ol>
                </nav>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] mb-10 shadow-2xl shadow-brand/10 ring-1 ring-slate-200/50">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 mb-10 leading-[1.15] tracking-tight">
                {post.title}
              </h1>
            </div>
          </Container>
        </div>

        {/* Article Content */}
        <div className="pb-24 text-slate-900">
          <Container>
            <div className="max-w-3xl mx-auto">
              <div className="[&_h2]:text-brand [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-6
                [&_p]:text-slate-600 [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:text-lg
                [&_strong]:text-slate-900 [&_strong]:font-bold
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_li]:text-slate-600 [&_li]:mb-2
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_li]:text-slate-600 [&_li]:mb-2
                [&_table]:w-full [&_table]:border-collapse [&_table]:mb-8
                [&_th]:bg-brand-soft [&_th]:text-brand [&_th]:p-4 [&_th]:text-left [&_th]:border [&_th]:border-slate-200
                [&_td]:p-4 [&_td]:border [&_td]:border-slate-200 [&_td]:text-slate-600">
                {post.content}
              </div>

              {/* Action Footer */}
              <div className="mt-16 pt-8 border-t border-slate-100 flex justify-center">
                <Link href="/#contact" className="px-8 py-3 bg-brand text-white font-bold rounded-2xl hover:bg-brand-2 transition-all shadow-xl shadow-brand/20">
                  Book Repair Now
                </Link>
              </div>
            </div>
          </Container>
        </div>

        <div className="bg-slate-50 border-y border-slate-100">
          <BlogSection />
        </div>
        
        <AppCTASection />
      </main>
      <Footer />
    </>
  );
}
