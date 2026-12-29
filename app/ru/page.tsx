import ProfilePage from '@/components/ProfilePage'
import { ru } from '@/lib/profile'
import { profileMetadata } from '@/lib/profile-metadata'

export const metadata = profileMetadata(ru)

export default function Page() {
  return <ProfilePage p={ru} />
}
