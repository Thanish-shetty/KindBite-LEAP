import { HeartHandshake, Leaf, UsersRound } from "lucide-react";
export default function About() {
  return (
    <section className="content-page about-page">
      <span className="eyebrow">
        <Leaf size={15} /> OUR MISSION
      </span>
      <h1>Care is a community thing.</h1>
      <p className="lead">
        KindBite makes it easier for neighbors to share useful things and
        show up for one another.
      </p>
      <div className="about-grid">
        <article>
          <HeartHandshake />
          <h2>Share with care</h2>
          <p>
            Surplus food and essentials can make a real difference when they
            find the right hands.
          </p>
        </article>
        <article>
          <UsersRound />
          <h2>Make it local</h2>
          <p>
            Donors and volunteers connect around their own neighborhoods, one
            pickup at a time.
          </p>
        </article>
      </div>
      <p>
        We’re building a practical, people-powered way to reduce waste and make
        everyday generosity part of the routine.
      </p>
    </section>
  );
}
