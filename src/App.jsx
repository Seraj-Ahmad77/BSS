import { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaBars,
  FaBookOpen,
  FaBullseye,
  FaFlask,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTimes,
  FaWhatsapp,
  FaPencilAlt,
  FaCertificate,
  FaUserTie,
  FaDirections,
} from "react-icons/fa";
import { info, courses, teachers } from "./data.js";
import EnquiryForm from "./EnquiryForm.jsx";
import { wrap, card, cta, icon, grid, title as h3, chip } from "./ui.js";
import Footer from "./Footer.jsx";

const links = [
  ["courses", "Courses"],
  ["teachers", "Teachers"],
  ["navodaya", "Navodaya"],
  ["fees", "Timing & Fees"],
  ["admission", "Admission"],
  ["location", "Location"],
];
const icons = [FaBookOpen, FaFlask, FaBullseye];
const stepIcons = [FaWhatsapp, FaMapMarkerAlt, FaPencilAlt];
const steps = [
  ["Enquiry bhejein", "Form bharkar WhatsApp par apni jaankari bhejein."],
  ["Coaching aayein", "Batch, timing aur fees ke baare mein baat karein."],
  ["Padhai shuru", "Apne batch mein shaamil hokar tayari shuru karein."],
];
const go = (id) =>
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });

const section =
  "reveal scroll-mt-[60px] translate-y-6 pt-14 opacity-0 transition-[opacity,translate] duration-600 [&.show]:translate-y-0 [&.show]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

function Heading({ children, className = "mb-6" }) {
  return (
    <h2
      className={`text-center font-serif text-[2.1rem] after:mx-auto after:mt-3 after:block after:h-0.5 after:w-16 after:bg-gold ${className}`}
    >
      {children}
    </h2>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  // Scroll karne par sections dheere se upar aate hain
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-gold/40 bg-navy/96 backdrop-blur-md">
        <div
          className={`${wrap} flex flex-wrap items-center justify-between py-2.5`}
        >
          <div className="flex items-center gap-2.5 font-serif font-extrabold text-ivory max-[761px]:text-[.9rem]">
            <span className="grid size-[38px] place-items-center rounded-full border border-gold text-gold">
              <FaGraduationCap />
            </span>
            {info.name}
          </div>
          <button
            className="hidden text-2xl text-ivory max-[961px]:block"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
          <nav
            className={`max-[961px]:w-full max-[961px]:flex-col ${open ? "max-[961px]:flex" : "max-[961px]:hidden"}`}
          >
            {links.map(([id, label]) => (
              <button
                key={id}
                className="rounded-lg px-3 py-1.5 font-semibold text-[#d9d6cc] hover:text-gold"
                onClick={() => {
                  setOpen(false);
                  go(id);
                }}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section className="border-b-[3px] border-gold bg-navy bg-hero py-[88px] text-white">
        <div
          className={`${wrap} grid grid-cols-[1.3fr_1fr] items-center gap-10 max-[761px]:grid-cols-1`}
        >
          <div>
            <span className="inline-block rounded-full border border-gold/50 px-3.5 py-[5px] text-[.9rem] text-gold">
              <FaMapMarkerAlt /> {info.address}
            </span>
            <h1 className="my-[18px] font-serif text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.15]">
              Aaj ki mehnat,
              <br />
              <em className="text-gold">kal ka bhavishya</em>
            </h1>
            <p className="my-4">
              Class 9 se 12 tak ki coaching aur Navodaya Vidyalaya pravesh
              pariksha ki tayari, apne hi gaon ke paas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className={cta} onClick={() => go("admission")}>
                Admission Enquiry <FaArrowRight />
              </button>
              <button
                className="rounded-[3px] border border-gold px-[22px] py-[11px] font-bold"
                onClick={() => go("courses")}
              >
                Courses dekhein
              </button>
            </div>
          </div>
          <div
            className="relative grid size-[280px] place-items-center justify-self-center rounded-full border border-gold text-[7rem] text-gold outline outline-offset-16 outline-gold/35 max-[761px]:mt-4 max-[761px]:size-[220px] max-[761px]:text-[5.5rem]"
            aria-hidden="true"
          >
            <FaGraduationCap />
            {[
              [FaBookOpen, "top-2.5 left-1"],
              [FaFlask, "top-10 -right-4"],
              [FaPencilAlt, "-bottom-2.5 left-[62px]"],
            ].map(([Icon, pos]) => (
              <span
                key={pos}
                className={`absolute grid size-[62px] place-items-center rounded-full border border-gold bg-navy text-2xl ${pos}`}
              >
                <Icon />
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-3 border-b border-gold bg-cream px-5 py-4 font-serif text-[1.15rem]">
        <FaCertificate className="text-[1.6rem] text-gold" />{" "}
        <strong>Manyata Prapt Coaching</strong>{" "}
        <span className="border border-gold px-3.5 py-0.5 text-base">
          Reg. No. {info.regNo}
        </span>
      </div>

      <main className={wrap}>
        <section id="courses" className={section}>
          <Heading>Hamare Courses</Heading>
          <div className={grid}>
            {courses.map((c, i) => {
              const Icon = icons[i] || FaBookOpen;
              return (
                <article
                  className={`${card} flex flex-col items-start border-t-[3px] border-t-gold transition hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(30,40,100,.16)]`}
                  key={c.title}
                >
                  <span className={icon}>
                    <Icon />
                  </span>
                  <h3 className={h3}>{c.title}</h3>
                  <div className="mb-5 flex flex-wrap gap-2">
                    {c.subjects.map((s) => (
                      <span className={chip} key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <button
                    className="mt-auto font-extrabold text-bronze"
                    onClick={() => go("admission")}
                  >
                    Enquiry karein <FaArrowRight />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section id="teachers" className={section}>
          <Heading>Hamare Teachers</Heading>
          <div className={grid}>
            {teachers.map((t) => (
              <article
                className={`${card} border-t-[3px] border-t-gold text-center`}
                key={t.name}
              >
                {/* <span className={icon}><FaUserTie /></span> */}
                <img
                  src={t.image}
                  alt={t.name}
                  className="mx-auto mb-4 h-36 w-36 rounded-full border-4 border-gold object-cover object-top shadow-md"
                />
                <h3 className={h3}>{t.name}</h3>
                <p className="mb-2 text-[.8rem] uppercase tracking-[.12em] text-bronze">
                  Specialist
                </p>
                <div className="mb-5 flex flex-wrap justify-center gap-2">
                  {t.subjects.map((x) => (
                    <span className={chip} key={x}>
                      {x}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <a
                    className="inline-flex items-center gap-1.5 rounded-[3px] border border-gold px-4 py-[9px] font-bold"
                    href={`tel:+91${t.phone}`}
                  >
                    <FaPhoneAlt /> {t.phone}
                  </a>
                  <a
                    className="inline-flex items-center gap-1.5 rounded-[3px] border border-gold px-4 py-[9px] font-bold"
                    href={`https://wa.me/91${t.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp /> WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="navodaya"
          className={`${section.replace("pt-14", "py-10")} mt-14 rounded border border-gold bg-linear-135 from-[#4a1426] to-[#2a0b18] px-6 text-center text-white outline-6 -outline-offset-1 outline-navy`}
        >
          <Heading className="mb-2">
            <FaBullseye /> Navodaya ki Tayari
          </Heading>
          <p className="my-4">
            Jawahar Navodaya Vidyalaya pravesh pariksha dene wale bachchon ke
            liye alag tayari. Batch ki jaankari ke liye sampark karein.
          </p>
          <button className={cta} onClick={() => go("admission")}>
            Jaankari lein
          </button>
        </section>

        <section id="fees" className={section}>
          <Heading>Batch Timing aur Fees</Heading>
          <div className="overflow-x-auto rounded shadow-[0_10px_30px_rgba(30,40,100,.08)]">
            <table className="w-full border-collapse bg-cream text-left [&_td]:border-b [&_td]:border-[#ece4d0] [&_td]:px-4 [&_td]:py-3.5 [&_th]:bg-navy [&_th]:px-4 [&_th]:py-3.5 [&_th]:text-gold">
              <thead>
                <tr>
                  <th>Batch</th>
                  <th>Timing</th>
                  <th>Monthly Fees</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.title}>
                    <td>
                      <b>{c.title}</b>
                    </td>
                    <td>{c.timing || "Sampark karein"}</td>
                    <td>{c.fee || "Sampark karein"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={section}>
          <Heading>Admission kaise lein</Heading>
          <ol className={`${grid} mb-4`}>
            {steps.map(([title, text], i) => {
              const Icon = stepIcons[i];
              return (
                <li className={`${card} text-center`} key={title}>
                  <span className={icon}>
                    <Icon />
                  </span>
                  <h3 className={h3}>
                    {i + 1}. {title}
                  </h3>
                  <p className="my-4">{text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="admission" className={section}>
          <Heading>Admission Enquiry</Heading>
          <EnquiryForm />
        </section>

        <section id="location" className={section}>
          <Heading>Hamari Location</Heading>
          <div className={`${card} text-center`}>
            <p className="my-4">
              <FaMapMarkerAlt /> {info.address}
            </p>
            <iframe
              className="mb-3.5 h-80 w-full"
              title="Coaching ka map"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(info.mapQuery)}&z=14&output=embed`}
            />
            <a
              className={cta}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaDirections /> Google Maps mein kholein
            </a>
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t-[3px] border-gold bg-navy px-5 py-9 text-center text-[#e0e2ff] [&_a]:text-gold [&_a]:underline [&_p]:my-4">
        <strong>{info.name}</strong>
        <p>{info.address}</p>
        <p>Manyata Prapt · Reg. No. {info.regNo}</p>
        {teachers.map((t) => (
          <p key={t.phone}>
            {t.name}: <a href={`tel:+91${t.phone}`}>{t.phone}</a>
          </p>
        ))}
      </footer>
      <Footer />
    </>
  );
}
