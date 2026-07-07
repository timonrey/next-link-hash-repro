import Link from "next/link";
import UrlDebugger from "./UrlDebugger";

const mainStyle = {
  maxWidth: "960px",
  margin: "0 auto",
  padding: "24px",
};

const navStyle = {
  display: "grid",
  gap: "12px",
  margin: "24px 0 32px",
  padding: "20px",
  background: "#ffffff",
  border: "1px solid #d6d3d1",
  borderRadius: "12px",
};

const sectionStyle = {
  minHeight: "70vh",
  padding: "24px 0",
  borderTop: "1px solid #d6d3d1",
};

const linkRowStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "12px",
};

export default function HomePage() {
  return (
    <>
      <UrlDebugger />
      <main style={mainStyle}>
        <h1>Next link hash reproduction</h1>
        <p>
          This page mirrors the docs scenario: open the page directly with a
          hash, then click another same-page section link, then navigate away
          and back.
        </p>

        <section style={navStyle}>
          <h2 style={{ margin: 0 }}>Same-page section links</h2>
          <div style={linkRowStyle}>
            <Link href="#section-a">Next hash link to section A</Link>
            <Link href="#section-b">Next hash link to section B</Link>
            <a href="#section-a">Native hash link to section A</a>
            <a href="#section-b">Native hash link to section B</a>
          </div>
          <h2 style={{ margin: "8px 0 0" }}>Cross-page links</h2>
          <div style={linkRowStyle}>
            <Link href="/other">
              Go to other page with Next pathname string
            </Link>
            <Link href={{ pathname: "/other" }}>
              Go to other page with Next pathname object
            </Link>
            <a href="/other">Go to other page with native link</a>
          </div>
        </section>

        <section id="section-a" style={sectionStyle}>
          <h2>Section A</h2>
          <p>
            Use this as the initial hash target. Start at{" "}
            <code>/#section-a</code> and then click the link for section B.
          </p>
          <p>
            The URL debugger above records history operations and hash events.
          </p>
        </section>

        <section id="section-b" style={sectionStyle}>
          <h2>Section B</h2>
          <p>
            This is the secondary section target used to check whether a second
            hash is appended or whether the existing hash is replaced.
          </p>
        </section>
      </main>
    </>
  );
}
