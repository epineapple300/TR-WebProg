import PortfolioGallery from "../../../components/portoGallery/portoGallery";

const imHero =
  "https://images.unsplash.com/photo-1747131403554-f3ecc2a991a0?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  
function Birthday() {
  return (
    <PortfolioGallery
      title= "BABY BIRTHDAY"
      description="Where Joy Comes in Small Packages"
      heroImage= {imHero}
    />
  );
}

export default Birthday;