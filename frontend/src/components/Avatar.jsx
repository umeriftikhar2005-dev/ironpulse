import { useState } from 'react';
import { initials } from '../utils';

// Profile picture, or the user's initials when no picture is set (or it fails to load)
function Avatar({ user, size = 40 }) {
  const [broken, setBroken] = useState(false);
  const style = { width: size, height: size, fontSize: size * 0.38 };

  if (user && user.avatarUrl && !broken) {
    return <img className="avatar" src={user.avatarUrl} alt={user.name} style={style} onError={() => setBroken(true)} />;
  }
  return (
    <span className="avatar avatar-initials" style={style} aria-hidden="true">
      {initials(user ? user.name : '')}
    </span>
  );
}

export default Avatar;
