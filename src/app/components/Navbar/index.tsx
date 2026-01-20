interface NavbarProps {
  title: string
}

const Navbar = ({ title }: NavbarProps) => {
  return (
    <nav className={`p-4 w-full text-white `}>
      <h1 className="text-lg font-semibold">{title}</h1>
    </nav>
  )
}

export default Navbar
