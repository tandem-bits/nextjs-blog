import Styles from './layout.module.css';
import Head from 'next/head';
import Image from 'next/image';
import utilStyles from '../styles/utils.module.css';
import Link from 'next/link';

const name = 'Shalin Mehta';
export const siteTitle = 'Next.js Sample Project';

export default function layout({ children , home}) {
    return (
        <div className={Styles.container}>
            <Head>
                <Link rel="icon" href='/favicon.ico' />
                <meta
                    name="description"
                    content="Learn how to build a blog with Next.js" />
                <meta
                    property="og:image"
                    content={''}
                />
                <meta
                    name="og:title"
                    content={siteTitle} />
                <meta
                    name="twitter:card"
                    content="summary_large_image" />
            </Head>

            <header className={Styles.header}>
                {home ? (
                    <>

                        <Image
                            priority
                            src="/images/profile.jpg"
                            className={utilStyles.borderCircle}
                            height={144}
                            width={144}
                            alt=""
                        />

                        <h1 className={utilStyles.heading2XL}>
                            {name}
                        </h1>
                    </>
                ) :
                    <>
                        <Link href="/">
                            <Image
                            priority
                            src="/images/profile.jpg"
                            className={utilStyles.borderCircle}
                            height={144}
                            width={144}
                            alt={name}
                            />
                        </Link>
                        <h2 className={utilStyles.headingLg}>
                            <Link href="/" className={utilStyles.colorInherit}>
                                {name}
                            </Link>
                        </h2>
                    </>
                }
            </header>
            <main>{children}</main>

        </div>
    );
} 