import PortfolioGallery from "../../../components/portoGallery/portoGallery";

const imHero =
  "https://images.unsplash.com/photo-1745118078939-6a9cfdef6c40?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

function Couple() {
  return (
    <PortfolioGallery
      title= "COUPLE PHOTOSHOOT"
      description="A Story of Love Told Through Every Frame"
      heroImage= {imHero}
    />
  );
}

export default Couple;