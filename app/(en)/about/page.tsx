import ProfilePage from '@/components/ProfilePage'
import { en } from '@/lib/profile'
import { profileMetadata } from '@/lib/profile-metadata'

export const metadata = profileMetadata(en)

export default function Page() {
  return <ProfilePage p={en} />
}
