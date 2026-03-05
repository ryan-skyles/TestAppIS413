import './App.css'

function Welcome() {
  return <h1>Some Favorite Artists</h1>
}

// function BandList() {
//   const bandNames = ['Imagine Dragons', 'The Weekend', 'Tame Impala'];

//   return (
//     <>
//       <h2>{bandNames[0]}</h2>
//       <h2>{bandNames[1]}</h2>
//       <h2>{bandNames[2]}</h2>
//     </>
//   )
// }
const bandNames = [
    {name: "Believer", members: "Dan Reynolds", released: 2018},
    {name: "Save your tears", members: "Abel", released: 2021},
    {name: "Dracula", members: "Kevin", released: 2025}
];

function Artist({name, members, released}: {name: string; members: string; released: number}) {

  return (
    <>
      <img />
      <h2>Song: {name} </h2>
      <h3>Real Name: {members}</h3>
      <h3>Released: {released}</h3>
    </>
  )
} 

function BandList() {
  return (
    <>
      {
        bandNames.map((singleBand) => (
          <Artist {...singleBand} />
        ))
      }
      {/* <Artist {...bandNames[0]}/>
      <Artist {...bandNames[1]}/>
      <Artist {...bandNames[2]}/> */}
    </>
  );
}


function App() {
  // const someVariable = 'Hello, world';
  return (
    <>
      {/* <h1>It's tradition to say {someVariable}</h1> */}
      <Welcome />
      <BandList />
    </>
  );
}

export default App
