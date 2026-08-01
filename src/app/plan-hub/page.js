import {
  CheckSquare,
  Wallet,
  Users,
  CalendarCheck,
  Image,
  MessageCircleMore,
  BookOpen,
} from "lucide-react";
export default function PlanHubPage() {
  return (
    <>
     

      <main className="bg-white">
        {/* Hero */}
        <section className="py-20 bg-gray-100">
          <div className="container mx-auto px-6 max-w-6xl">
            <span className="text-4xl font-semibold uppercase tracking-wider text-black">
              PLANHUB
            </span>

            <h1 className="text-4xl font-bold text-black mt-4 leading-tight">
              Meet PlanHub — The Easiest Way to Plan Your Event Online
            </h1>

            <p className="text-lg text-gray-600 mt-6 max-w-3xl">
              Planning an event means remembering hundreds of things at once.
              Venue booking, guest list, vendor calls, budget tracking,
              decoration ideas, and much more. PlanHub keeps everything
              organised in one place.
            </p>
          </div>
        </section>

        {/* About */}
        <section className="py-16">
          <div className="container mx-auto px-6 max-w-5xl space-y-6 text-gray-700 text-lg leading-8">
            <p>
              Most people try to manage everything across phone calls,
              WhatsApp messages, and paper notes. It gets confusing very
              quickly.
            </p>

            <p>
              PlanHub is Phozt's free online event planning tool. It puts
              everything in one place—easy to use, easy to track, and
              stress-free.
            </p>

            <p>
              Whether your wedding is one year away or your birthday party
              is next month, PlanHub helps you stay organised every step of
              the way.
            </p>
          </div>
        </section>

        {/* Features */}
  {/* Features */}
<section className="py-20 bg-gray-100">
  <div className="container mx-auto px-6 max-w-6xl">
    <h2 className="text-4xl font-bold text-center mb-14 text-black">
      What You Can Do with PlanHub
    </h2>

    <div className="flex flex-col gap-6">

      {/* Card 1 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <CheckSquare className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Make Event Checklists
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              PlanHub creates a personalised checklist based on your event type
              with suggested deadlines so nothing gets forgotten.
            </p>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <Wallet className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Track Your Budget
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              Add your budget, assign spending categories, and track expenses
              in real time so you always know how much you've spent.
            </p>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <Users className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Manage Your Guest List
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              Keep every guest in one place, track RSVPs, confirmations,
              invitations, and any special requirements.
            </p>
          </div>
        </div>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <CalendarCheck className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Book & Track Vendors
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              Store vendor contacts, booking confirmations, payment schedules,
              and meeting reminders in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Card 5 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <Image className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Save Ideas & Inspiration
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              Save decoration ideas, floral arrangements, themes, inspiration,
              and share them with the Phozt planning team.
            </p>
          </div>
        </div>
      </div>

      {/* Card 6 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <MessageCircleMore className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Get Expert Advice
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              Connect directly with Phozt planners for recommendations,
              suggestions, and planning guidance whenever you need help.
            </p>
          </div>
        </div>
      </div>

      {/* Card 7 */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-8 h-8 text-white" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-black">
              Download Planning Guides
            </h3>

            <p className="mt-3 text-lg text-gray-600 leading-8">
              Access free planning guides for weddings, birthdays, baby
              showers, corporate events, anniversaries, and many more.
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

        {/* CTA */}
        <section className="py-20">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-4xl font-bold mb-6 text-black">
              Plan Every Moment with Confidence
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              PlanHub takes the stress out of event planning. Stay organised,
              stay on budget, and enjoy every moment of your special day.
            </p>

            <a
              href="/contact"
              className="inline-flex bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              Start Planning Today
            </a>
          </div>
        </section>
      </main>

      
    </>
  );
}