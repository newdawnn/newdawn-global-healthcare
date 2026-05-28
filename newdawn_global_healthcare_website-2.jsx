// SEARCH-ENGINE-OPTIMIZED WEBSITE FOR NEWDAWN GLOBAL HEALTHCARE NIGERIA
// READY FOR DEPLOYMENT ON: www.newdawnglobalhealth.ng
// FRAMEWORK: React / Next.js Compatible
// FEATURES:
// - SEO Optimized
// - Mobile Responsive
// - Google Search Ready
// - Contact & Enquiry Forms
// - Health Plan Listings
// - HMO Partnership Showcase
// - Corporate & Family Healthcare Branding

// DEPLOYMENT READY WEBSITE FOR
// www.newdawnglobalhealth.ng
// Built with React + Tailwind CSS
// Recommended Hosting: Vercel, Netlify or Hostinger VPS
// Domain Connection Required Through Your Hosting Provider

export default function NewDawnGlobalHealthcareWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      <head>
        <title>NewDawn Global Healthcare Nigeria | NHIA-Compliant Health Insurance Plans</title>
        <meta
          name="description"
          content="Affordable NHIA-compliant healthcare plans in Nigeria for individuals, families and corporate organisations. Partnered with Ally Healthcare Limited and national HMOs."
        />
        <meta
          name="keywords"
          content="Health Insurance Nigeria, HMO Nigeria, NHIA Healthcare Plans, Corporate Health Insurance, Family Health Plans, Ally Healthcare Limited, NewDawn Global Healthcare Nigeria"
        />
      </head>
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-green-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-blue-900 leading-tight">
              NEWDAWN
            </h1>
            <h2 className="text-2xl font-bold text-green-700 -mt-1">
              GLOBAL HEALTHCARE NIGERIA
            </h2>
            <p className="text-orange-600 font-semibold mt-1">
              Healthier Today, Stronger Tomorrow
            </p>
          </div>

          <div className="mt-4 md:mt-0 text-right">
            <p className="font-bold text-green-700">RC: 3123558</p>
            <p className="text-sm font-medium">NHIA-Compliant Healthcare Solutions</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              Corporate & Family Health Insurance Solutions
            </h1>
            <p className="text-lg leading-8 mb-6">
              Affordable, accessible and NHIA-aligned healthcare plans for individuals,
              families, SMEs, corporate organisations and associations across Nigeria.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">
                Explore Plans
              </button>
              <button className="bg-orange-500 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">
                Enrol Now
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1516589091380-5d8e87df6999?q=80&w=1200&auto=format&fit=crop"
              alt="Happy family"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-6">
            {[
              ["Comprehensive Coverage", "Outpatient, inpatient, maternity and emergency care"],
              ["Wide Provider Network", "Access to hospitals and clinics nationwide"],
              ["Cashless Treatment", "Seamless billing with partner providers"],
              ["Affordable Premiums", "Flexible plans for all income levels"],
              ["Fast Enrolment", "Registration completed within 3 working days"],
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-md p-6 text-center border border-slate-100">
                <h3 className="font-bold text-green-700 text-lg mb-3">{item[0]}</h3>
                <p className="text-sm leading-6">{item[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-blue-900">
              Our Healthcare Plans
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Flexible healthcare packages designed for individuals, families and organisations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Diamond Essential",
                price: "₦4,000/month",
                color: "green",
                benefits: [
                  "Basic outpatient care",
                  "Emergency treatment",
                  "Dental & eye care",
                  "Maternity support",
                ],
              },
              {
                name: "Diamond Basic",
                price: "₦5,500/month",
                color: "blue",
                benefits: [
                  "Specialist consultations",
                  "Semi-private ward",
                  "Physiotherapy",
                  "Chronic disease management",
                ],
              },
              {
                name: "Diamond Standard",
                price: "₦6,333/month",
                color: "purple",
                benefits: [
                  "Advanced diagnostics",
                  "Private ward access",
                  "Mental health support",
                  "Gym access",
                ],
              },
              {
                name: "Diamond Premium",
                price: "₦12,500/month",
                color: "orange",
                benefits: [
                  "Cancer diagnosis support",
                  "Spa access",
                  "Executive wellness",
                  "Comprehensive specialist care",
                ],
              },
              {
                name: "Diamond Executive",
                price: "₦17,500/month",
                color: "indigo",
                benefits: [
                  "Dialysis & chemotherapy",
                  "Radiotherapy",
                  "Executive private care",
                  "Premium wellness package",
                ],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className="rounded-3xl shadow-xl border border-slate-200 overflow-hidden bg-white"
              >
                <div className="bg-blue-900 text-white p-6">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-3xl font-extrabold mt-3">{plan.price}</p>
                </div>

                <div className="p-6">
                  <ul className="space-y-3">
                    {plan.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-green-700 font-bold">✔</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="mt-8 w-full bg-green-700 text-white py-3 rounded-2xl font-bold hover:bg-green-800 transition">
                    Choose Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop"
              alt="Healthcare partners"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-blue-900 mb-6">
              HMO Partnerships With National Coverage
            </h2>

            <p className="text-lg leading-8 mb-6">
              We work in partnership with National Health Maintenance Organisations
              (HMOs) across Nigeria to deliver affordable, reliable and quality
              healthcare access nationwide.
            </p>

            <div className="bg-white rounded-3xl shadow-md p-6 border border-slate-100 space-y-4">
              <h3 className="text-2xl font-bold text-green-700">
                Partner HMOs
              </h3>

              <ul className="space-y-3 text-lg">
                <li>✔ Ally Healthcare Limited</li>
                <li>✔ NHIA-Licensed National HMOs</li>
                <li>✔ Nationwide Provider Network</li>
                <li>✔ Corporate Healthcare Partnerships</li>
                <li>✔ Family & Group Health Plans</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-extrabold mb-6">
              Contact Us
            </h2>

            <div className="space-y-4 text-lg leading-8">
              <p>
                📍 71, Mokola Street, Ilugun Road,
                (Shalom Hospital & Maternity Home), Abeokuta.
              </p>

              <p>📞 07055661300 | 07062707177 | 08068288238</p>

              <p>✉ info@newdawnglobalhealth.ng</p>
              <p>✉ newdawnglobalhealth@gmail.com</p>

              <p>🌐 www.newdawnglobalhealth.ng</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 text-slate-800 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-blue-900">
              Send Us A Message
            </h3>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-2xl px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-2xl px-4 py-3"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-2xl px-4 py-3"
              />

              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full border rounded-2xl px-4 py-3"
              ></textarea>

              <button className="w-full bg-green-700 text-white py-4 rounded-2xl font-bold hover:bg-green-800 transition">
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-6 text-center">
        <p className="font-semibold text-lg">
          HEALTHIER TODAY, STRONGER TOMORROW. TOGETHER, WE BUILD A HEALTHIER NIGERIA.
        </p>
      </footer>
    </div>
  );
}
