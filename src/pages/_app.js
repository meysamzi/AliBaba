import "../../styles/globals.css";
import Head from "next/head";
import Navbar from "../Provider/Navbar";
import { appWithTranslation } from "next-i18next";
import BorderProvider from "../Provider/BorderProvider";
import Footer from "../components/Footer";
import DarkMode from "../components/DarkMode";
import { ThemeProvider } from "next-themes";

function MyApp({ Component, pageProps }) {
  return (
    <div>
      <Head>
        <title>تستی متن تستی - متن تستی تستی متن تستی | تست تست</title>
        <meta
          name="description"
          content="متن تستی تستی متن تستی از تست تست : با سابقه ترین و معتبرترین سامانه تستی تستی متن تستی و متن تستی اینترنتی تستی متن تستی تستی و تستی تستی و تستی"
        />
        <link rel="shortcut icon" />
      </Head>
      <ThemeProvider attribute="class">
        <Navbar>
          <BorderProvider>
            <Component {...pageProps} />
          </BorderProvider>
        </Navbar>
        <Footer />
        <DarkMode />
      </ThemeProvider>
    </div>
  );
}

export default appWithTranslation(MyApp);
