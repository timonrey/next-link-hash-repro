import Link from "next/link";
import UrlDebugger from "../UrlDebugger";

const mainStyle = {
  maxWidth: "960px",
  margin: "0 auto",
  padding: "24px",
};

const sectionStyle = {
  display: "grid",
  gap: "12px",
  padding: "20px",
  background: "#ffffff",
  border: "1px solid #d6d3d1",
  borderRadius: "12px",
};

export default function OtherPage() {
  return (
    <>
      <UrlDebugger />
      <main style={mainStyle}>
        <h1>Other page</h1>
        <p>
          Return to the homepage after arriving there with an initial hash to
          see whether a stale fragment is restored during client-side
          navigation.
        </p>

        <section style={sectionStyle}>
          <Link href="/">Back home with Next pathname string</Link>
          <Link href={{ pathname: "/" }}>
            Back home with Next pathname object
          </Link>
          <Link href="/#section-a">Back home with Next pathname plus hash</Link>
          <a href="/">Back home with native link</a>
        </section>
      </main>
    </>
  );
}
