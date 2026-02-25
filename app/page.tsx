import {NavbarWrapper} from "./component/component/navbarWrapper";
import {LandingPage} from "./component/landingPage";
import {ImageSection} from "./component/imageSection";
import {BarActive} from "./component/barActive";
import {FonctionSection} from "./component/fonctionSection";
import {ReviewSection} from "./component/reviewSecion";
import {TarifSection} from "./component/tarifSection"
import {TransformSection} from "./component/transformSection";
import {FooterSection} from "./component/footerSection"
export default function Home() {
  return (
     <div className="flex flex-col h-screen">
      <NavbarWrapper />
      
      <LandingPage />
      <ImageSection />
      <BarActive />
      <FonctionSection />
      <ReviewSection/>
      <TarifSection/>
      <TransformSection/>
      <FooterSection/>
     </div>
  );
}
