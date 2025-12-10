function Header({header, msg, children}) {

  return (
    <h1> Header Section {header.email} | {msg} {children}</h1>
  )
}

function Footer() {
  return (
    <h1>Footer Section </h1>
  )
}

export {Header,Footer};