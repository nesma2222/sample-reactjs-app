// function MyButton() {
//   return (
//     
//   );
// }
// export default MyButton;

//or export default function MyButton....
export default function Content({ username }) {
  return(
    <>         
   <p>Welcome, {username}</p>
   <button>I am a button</button>
    </>
  );
}