import './Header.css'


export function Header() {
  return (
  <div className='header'>
    <ProfilePic />
    <Name />
    <Employment />
  </div>
  );
}

function Name() {
  return (
    <h3 className='name'>
      Jan Kowalski
    </h3>
  );
}

function Employment() {
  return (
    <div className='employment'>
      <div className='position'>
        Software Engineer
      </div>
      <div className='employer'>
        Alphabet Inc.
      </div>
    </div>
  );
}


export function ProfilePic() {
  const imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Ted_Kaczynski_2_%28cropped%29.jpg/960px-Ted_Kaczynski_2_%28cropped%29.jpg';
  return (
  <img className = 'profile-pic'
  src = {imageUrl}/>
  );
}

export default Header;


