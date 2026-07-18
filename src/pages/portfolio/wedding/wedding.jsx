import PortfolioGallery from "../../../components/portoGallery/portoGallery";

const imHero =
  "https://images.unsplash.com/photo-1520886272478-69aed2b3685b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHdlZGRpbmclMjBkYXl8ZW58MHx8MHx8fDA%3D";
  
function Wedding() {
  return (
    <PortfolioGallery
      title= "WEDDING"
      description="A Story of Love Told Through Every Frame"
      heroImage= {imHero}
    />
  );
}

export default Wedding;