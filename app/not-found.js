import Link from 'next/link'
// import Nav from "./components/Nav";
 
export default function NotFound() {
  return (
    <main className='main'>
    {/*<Nav />*/}
    <div style={{
      height: "40vh",
      display: "flex",
      flexDirection: "column",
      paddingLeft: "20px",
      paddingRight: "20px",
      justifyContent: "center"}}
      >
    <div>
      <h1 style={{fontSize: "28px"}}>404</h1>
      <p>Page Not Found.</p>
    </div>
    </div>
    </main>
  )
}