import { Contact } from "@/app/[locale]/(home)/Contact"
import { Disclaimer } from "@/app/[locale]/(home)/Disclaimer"
import { Download } from "@/app/[locale]/(home)/Download"
import { Hero } from "@/app/[locale]/(home)/Hero"
import { Highlights } from "@/app/[locale]/(home)/Highlights"
import { Divider } from "@/components/Divider"

export default function HomePage() {
  return (
    <>
      <main>
        {/* <Banner /> */}

        <Hero />

        <Highlights />

        <Disclaimer />

        <Download />

        <Divider />

        <Contact />
      </main>
    </>
  )
}
