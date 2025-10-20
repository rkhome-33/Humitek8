
import React, { useMemo, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, Clock, CheckCircle2, Droplets, Wrench, Ruler, MapPin, ArrowRight, FileText, Check } from "lucide-react";

const SEO_TITLE = "HUMITEK | Recherche de fuites & infiltrations a Bordeaux – Diagnostic humidite";
const SEO_DESC  = "Recherche de fuites non destructive, diagnostic infiltrations et humidite a Bordeaux, Gironde & Nouvelle-Aquitaine. Experts independants, mesures instrumentees (thermographie, hygrometrie, inspection video) et recommandations de travaux.";
const SEO_KW    = "recherche de fuite Bordeaux, diagnostic humidite, infiltration d eau, expert batiment";

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ kicker, title, children }) => (
  <div className="mb-8 text-center">
    {kicker && <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-600">{kicker}</div>}
    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
    {children && <p className="mx-auto mt-3 max-w-2xl text-slate-600">{children}</p>}
  </div>
);

const Pill = ({ icon: Icon, children, className = "" }) => (
  <div className={`inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm ${className}`}>
    {Icon && <Icon className="h-4 w-4" aria-hidden />}
    <span>{children}</span>
  </div>
);

const Bullet = ({ children }) => (
  <li className="flex items-start gap-2">
    <Check className="mt-1 h-5 w-5 flex-none text-sky-600" />
    <span className="text-sm text-slate-700">{children}</span>
  </li>
);

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  function validate(form) {
    const e = {};
    if (!form.get("name")?.toString().trim()) e.name = "Nom requis";
    const phone = form.get("phone")?.toString().trim();
    if (!phone) e.phone = "Telephone requis";
    const email = form.get("email")?.toString().trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Email invalide";
    return e;
  }
  async function onSubmit(e) {
    e.preventDefault();
    setErrors({});
    const formData = new FormData(e.currentTarget);
    const eMap = validate(formData);
    if (Object.keys(eMap).length) { setErrors(eMap); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    alert("Merci ! Votre demande a ete enregistree. Nous revenons vers vous rapidement.");
    e.currentTarget.reset();
  }
  const fieldCls = "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100";
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Nom*</label>
        <input name="name" className={fieldCls} placeholder="Jean Dupont" />
        {errors.name && <p className="mt-1 text-sm text-rose-600">{errors.name}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Telephone*</label>
        <input name="phone" className={fieldCls} placeholder="06 59 61 02 85" />
        {errors.phone && <p className="mt-1 text-sm text-rose-600">{errors.phone}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
        <input name="email" className={fieldCls} placeholder="contact@humitek.fr" />
        {errors.email && <p className="mt-1 text-sm text-rose-600">{errors.email}</p>}
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-medium text-slate-700">Message</label>
        <textarea name="message" rows={4} className={fieldCls} placeholder="Decrivez votre besoin (fuite, infiltration, diagnostic…)" />
      </div>
      <div className="sm:col-span-2 flex items-start gap-2">
        <input id="gdpr" type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
        <label htmlFor="gdpr" className="text-sm text-slate-600">J accepte d etre recontacte et la politique de confidentialite.</label>
      </div>
      <div className="sm:col-span-2">
        <button disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70">
          <Phone className="h-5 w-5" />
          {loading ? "Envoi…" : "Demander un devis"}
        </button>
      </div>
    </form>
  );
};

export default function Home() {
  const trustBullets = useMemo(() => [
    { icon: CheckCircle2, label: "Experts en pathologies du batiment" },
    { icon: Clock, label: "Intervention rapide" },
    { icon: MapPin, label: "Bordeaux · Nouvelle-Aquitaine" },
  ], []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Head>
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESC} />
        <meta name="keywords" content={SEO_KW} />
      </Head>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image src="/logo_humitek.png" alt="HUMITEK" fill className="object-contain" priority />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">HUMITEK</div>
              <div className="text-xs text-slate-500">Maitriser l humidite</div>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <a href="#services" className="hover:text-sky-700">Services</a>
            <a href="#avis" className="hover:text-sky-700">Avis</a>
            <a href="#contact" className="hover:text-sky-700">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="tel:+33659610285" className="hidden rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100 sm:inline-flex items-center gap-2">
              <Phone className="h-4 w-4"/> 06 59 61 02 85
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-700">
              Devis <ArrowRight className="h-4 w-4"/>
            </a>
          </div>
        </Container>
      </header>

      <section className="relative border-b border-slate-200 bg-white">
        <div className="absolute inset-0">
          <Image src="/hero-realistic-blend.svg" alt="Murs moisis, fuite d eau, degat des eaux, image thermique - fondu" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-sky-900/10" />
        </div>
        <Container className="relative grid grid-cols-1 items-center gap-8 py-16 lg:grid-cols-2">
          <div>
            <Pill icon={ShieldCheck}>Maitriser l humidite</Pill>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Recherche de fuites, Recherche d infiltrations, Diagnostic Humidite
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-50/90 sm:text-slate-100">
              Illustrations realistes avec fondu: moisissures, fuite, degat des eaux, camera thermique.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-sky-700">
                Demander un devis <ArrowRight className="h-5 w-5"/>
              </a>
              <a href="tel:+33659610285" className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/10 px-5 py-3 font-semibold text-white shadow-sm backdrop-blur hover:bg-white/20">
                Appeler le 06 59 61 02 85
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section id="services" className="border-b border-slate-200 bg-white py-12">
        <Container>
          <SectionTitle kicker="Services" title="Nos expertises">
            Diagnostics instrumentes, recherche de causes et recommandations de mise en oeuvre.
          </SectionTitle>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Droplets className="h-6 w-6"/>
                </div>
                <h3 className="text-lg font-semibold">Recherche de fuites</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Localisation non destructive par approche multi-instrumentale: thermographie IR, hygrometrie, cameras d inspection, tests traceurs.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet>Cartographie d humidification</Bullet>
                <Bullet>Detection des points singuliers</Bullet>
                <Bullet>Rapport exploitable pour travaux</Bullet>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Ruler className="h-6 w-6"/>
                </div>
                <h3 className="text-lg font-semibold">Diagnostic infiltrations</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Analyse des entrees d eau structurelles: relevés d etancheite, murs enterres, interfaces menuiseries/facades, toitures-terrasses.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet>Essais pour confirmer les hypotheses</Bullet>
                <Bullet>Traacabilite des causes</Bullet>
                <Bullet>Preconisations de remise en conformite</Bullet>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <FileText className="h-6 w-6"/>
                </div>
                <h3 className="text-lg font-semibold">Expertise conseil avant vente</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Etat des lieux independant: causes probables, estimation des correctifs, analyse des impacts. Reduction du risque de vice cache.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet>Rapport clair et illustre</Bullet>
                <Bullet>Hierarchisation des urgences</Bullet>
                <Bullet>Echanges avec notaires et parties</Bullet>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Wrench className="h-6 w-6"/>
                </div>
                <h3 className="text-lg font-semibold">Solutions adaptees</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Accompagnement vers les solutions: injections de resine, cuvelage, ventilation, etancheites exterieures et drainage.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet>Priorisation technique et budgetaire</Bullet>
                <Bullet>Coordination avec entreprises</Bullet>
                <Bullet>Controles post-intervention</Bullet>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section id="avis" className="border-b border-slate-200 bg-white py-12">
        <Container>
          <SectionTitle kicker="Avis" title="Avis Google">
            Retours clients.
          </SectionTitle>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { name: "A. Martin", text: "Diagnostic precis et recommandations claires." },
              { name: "S. Bernard", text: "Fuite localisee rapidement." },
              { name: "C. Dupuy", text: "Conseil avant achat pertinent." },
            ].map((r, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <p className="text-sm text-slate-700">"{r.text}"</p>
                <div className="mt-3 text-sm font-semibold text-slate-900">— {r.name}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="contact" className="bg-slate-50 py-12">
        <Container>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Contact & Devis</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">Bordeaux – Nouvelle-Aquitaine.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
                  <Phone className="h-6 w-6"/>
                </div>
                <div>
                  <div className="font-semibold">Un besoin urgent ?</div>
                  <div className="text-sm text-slate-600">Appelez-nous ou laissez vos coordonnees.</div>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li><strong>Tel.</strong> : <a className="text-sky-700 hover:underline" href="tel:+33659610285">06 59 61 02 85</a></li>
                <li><strong>Email</strong> : <a className="text-sky-700 hover:underline" href="mailto:contact@humitek.fr">contact@humitek.fr</a></li>
                <li><strong>Adresse</strong> : HUMITEK – 9 Rue de Conde, 33000 Bordeaux</li>
                <li><strong>Zone</strong> : Bordeaux · Nouvelle-Aquitaine</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
