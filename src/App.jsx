import './App.css'
import Post from './components/Post'

function App() {
  return (
    <>
      <div>
        <h1>Posts</h1>
        <Post author="Sridhar" body="React is a JavaScript library for building user interfaces." />
        <Post author="John Doe" body="React makes it painless to create interactive UIs." />
      </div>
    </>
  )
}

export default App
