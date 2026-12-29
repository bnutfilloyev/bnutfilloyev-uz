import ProfilePage from '@/components/ProfilePage'
import { uz } from '@/lib/profile'
import { profileMetadata } from '@/lib/profile-metadata'

export const metadata = profileMetadata(uz)

export default function Page() {
  return <ProfilePage p={uz} />
}
