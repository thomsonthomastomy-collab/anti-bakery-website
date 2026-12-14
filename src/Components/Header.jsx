

const Header = () => {
  return (
   <header>
  <nav className="container-x flex items-center justify-between pt-5 ">
    <h1 className="font-script  text-4xl text-primary">Anti</h1>
    <ul className="flex gap-12  text-lg">
    <a className="font-medium hover:text-primary" href="">Home</a>
    <a className="font-medium  hover:text-primary"href="">Menu</a>
    <a className="font-medium  hover:text-primary" href="">About</a>
    <a className="font-medium  hover:text-primary"href="">Contact</a>
     </ul>
    <button className=" bg-primary rounded-full px-6 py-2 text-white text-sm font-semibold hover:bg-primary-dark">Log in</button>
  </nav>
</header>
  )
}

export default Header