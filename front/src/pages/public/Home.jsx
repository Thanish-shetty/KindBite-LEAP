import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  HeartHandshake,
  Leaf,
  MapPin,
  PackageCheck,
  Recycle,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Leaf size={15} /> GOOD FOOD. GOOD NEIGHBORS.
          </span>
          <h1>
            A little kindness
            <br />
            goes a <em>long way.</em>
          </h1>
          <p>
            We bring neighbors together to share good food and everyday
            essentials with people who need them.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/register">
              Share a donation <ArrowRight size={17} />
            </Link>
            <Link className="button button-outline" to="/register">
              Volunteer with us
            </Link>
          </div>
          <div className="hero-note">
            <span className="avatar-stack">
              <i>J</i>
              <i>A</i>
              <i>M</i>
            </span>
            <span>
              <b>Neighbors helping neighbors</b>
              <small>Every little act adds up.</small>
            </span>
          </div>
        </div>
        <div className="hero-art">
          <div
            className="hero-image"
            role="img"
            aria-label="Fresh produce ready to be shared"
          />
          <div className="floating-note">
            <span className="float-icon">
              <HeartHandshake size={20} />
            </span>
            <span>
              <b>Shared with care</b>
              <small>Picked up by a local volunteer</small>
            </span>
          </div>
          <div className="sun-stamp">
            GOOD
            <br />
            GROWS
            <br />
            <span>HERE</span>
          </div>
          <span className="hero-scribble">share a little ♡</span>
        </div>
        <div className="hero-deco deco-one" />
        <div className="hero-deco deco-two" />
      </section>
      <section className="impact-strip">
        <div>
          <strong>01</strong>
          <span>Good food, less waste</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Care in every community</span>
        </div>
        <div>
          <strong>03</strong>
          <span>More hands, more hope</span>
        </div>
      </section>
      <section className="section how-section">
        <div className="section-heading">
          <span className="eyebrow">A SIMPLE WAY TO DO GOOD</span>
          <h2>
            Small steps. <em>Real impact.</em>
          </h2>
          <p>
            Kindness moves best when we make it easy for everyone to take part.
          </p>
        </div>
        <div className="steps">
          <article>
            <span className="step-num">01</span>
            <div className="step-icon">
              <Boxes />
            </div>
            <h3>Share what you can</h3>
            <p>
              Post surplus food or essentials with a few details and a pickup
              time that works for you.
            </p>
          </article>
          <article>
            <span className="step-num">02</span>
            <div className="step-icon">
              <UsersRound />
            </div>
            <h3>A neighbor steps in</h3>
            <p>
              A local volunteer claims your donation and coordinates a safe,
              convenient pickup.
            </p>
          </article>
          <article>
            <span className="step-num">03</span>
            <div className="step-icon">
              <PackageCheck />
            </div>
            <h3>Good things find a home</h3>
            <p>
              Your contribution reaches someone nearby, and together we waste
              less and care more.
            </p>
          </article>
        </div>
      </section>
      <section className="join-banner">
        <div className="join-icon">
          <Recycle size={25} />
        </div>
        <div>
          <span className="eyebrow eyebrow-light">
            BE PART OF THE BRIGHTER SIDE
          </span>
          <h2>There’s a place for your kindness here.</h2>
          <p>
            Give what you have. Offer a little time. Help good things find their
            way.
          </p>
        </div>
        <Link className="button button-white" to="/register">
          Get started <ArrowUpRight size={17} />
        </Link>
      </section>
      <section className="section roles-section">
        <div className="section-heading">
          <span className="eyebrow">GOODNESS HAS MANY HANDS</span>
          <h2>
            How will you <em>show up?</em>
          </h2>
        </div>
        <div className="role-cards">
          <article>
            <span className="role-icon">
              <HeartHandshake />
            </span>
            <span className="eyebrow">FOR DONORS</span>
            <h3>Pass good things along.</h3>
            <p>
              Give perfectly good food and essentials a second life right in
              your neighborhood.
            </p>
            <Link to="/register">
              Become a donor <ArrowRight size={15} />
            </Link>
          </article>
          <article>
            <span className="role-icon role-icon-gold">
              <MapPin />
            </span>
            <span className="eyebrow">FOR VOLUNTEERS</span>
            <h3>Be the link that matters.</h3>
            <p>
              Give your time to make sure local donations reach the people who
              need them.
            </p>
            <Link to="/register">
              Become a volunteer <ArrowRight size={15} />
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
