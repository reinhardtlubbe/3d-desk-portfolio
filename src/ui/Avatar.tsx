import { useState } from 'react'
import { profile } from '../data/content'

const initials = profile.name
  .split(' ')
  .map((part) => part[0])
  .join('')

interface AvatarProps {
  /** Container class providing size, shape and the gradient behind the photo. */
  className: string
}

/** Profile photo, or the gradient initials until a photo exists at profile.photoUrl. */
export default function Avatar({ className }: AvatarProps) {
  const [failed, setFailed] = useState(!profile.photoUrl)

  return (
    <div className={className} aria-hidden="true">
      {failed ? (
        initials
      ) : (
        <img
          src={profile.photoUrl}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit', display: 'block' }}
        />
      )}
    </div>
  )
}
