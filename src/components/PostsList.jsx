import Post from './Post';
import classes from './PostsList.module.css'

function PostsList() {
  return (
    <ul className={classes.posts}>
      <Post author="Sridhar" body="React is a JavaScript library for building user interfaces." />
      <Post author="John Doe" body="React makes it painless to create interactive UIs." />
    </ul>
  )
}

export default PostsList