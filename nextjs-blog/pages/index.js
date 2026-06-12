import Link from 'next/link';
import Head from 'next/head';
import Layout, {siteTitle} from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      <section className={utilStyles.headingMd}>
        <p>W Next.js</p>
        <p>
          (YAYAYAY This is a cool web app built using Next.js with prerendering etc)
        </p>
      </section>
    </Layout>
  );
}
