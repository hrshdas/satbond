import {
  type Choice,
  EnquiryContext,
  FloatingWhatsApp,
  useEnquiryLink,
} from "./components/WhatsApp"
import { PRODUCTS } from "./products"
import { useRef, useState } from "react"
import ShoeGrade from "./components/ShoeGrade"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ProductSystem from "./components/ProductSystem"
import Applications from "./components/Applications"
import Advantage from "./components/Advantage"
import HowItWorks from "./components/HowItWorks"
import Professionals from "./components/Professionals"
import TechnologyStory from "./components/TechnologyStory"
import DealerCTA from "./components/DealerCTA"
import Catalogue, { type CatalogueHandle } from "./components/Catalogue"
import Footer from "./components/Footer"

export default function App() {
  const catalogue = useRef<CatalogueHandle>(null)
  const [hero, setHero] = useState(PRODUCTS[0].name)
  const [product, setProduct] = useState(PRODUCTS[0].name)
  const [selected, setSelected] = useState("")
  const [choices,setChoices] = useState<Record<string,Choice>>(() => Object.fromEntries([
    ...PRODUCTS.map(p=>[p.name,{pack:p.packs?.[0],quantity:1}]),
    ["Shoe Grade",{quantity:1}]
  ]))
  function onChoice(name:string,choice:Choice) {
    setSelected(name)
    setChoices(previous=>({...previous,[name]:choice}))
  }
  const enquiry = useEnquiryLink(hero, product, selected, choices)
  return (
    <EnquiryContext.Provider value={enquiry}>
      <div style={{ minHeight: "100vh", background: "#fff" }}>
        <Navbar onCatalogue={() => catalogue.current?.preview()} />
        <main id="home">
          <Hero onSlide={setHero} />
          <ProductSystem choices={choices} onChoice={onChoice} onProduct={setProduct} onSelect={setSelected} />
          <ShoeGrade choices={choices} onChoice={onChoice} />
          <Applications />
          <Advantage />
          <HowItWorks />
          <Professionals />
          <TechnologyStory />
          <DealerCTA />
          <Catalogue ref={catalogue} />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </EnquiryContext.Provider>
  )
}
