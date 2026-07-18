import PortfolioGallery from "../../../components/portoGallery/portoGallery";

const imHero =
  "https://plus.unsplash.com/premium_photo-1693245834937-e0a2212f6ef1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  
function SS() {
  return (
    <PortfolioGallery
      title= "SWEET 17TH"
      description= "The Beauty of a New Chapter"
      heroImage= {imHero}
    />
  );
}

export default SS;