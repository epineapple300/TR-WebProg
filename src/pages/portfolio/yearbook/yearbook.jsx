import PortfolioGallery from "../../../components/portoGallery/portoGallery";

const imHero =
  "https://images.pexels.com/photos/7683882/pexels-photo-7683882.jpeg?cs=srgb&dl=pexels-rdne-7683882.jpg&fm=jpg";
  
function Yearbook() {
  return (
    <PortfolioGallery
      title= "YEARBOOK"
      description="Creating Memories That Last a Lifetime"
      heroImage= {imHero}
    />
  );
}

export default Yearbook;