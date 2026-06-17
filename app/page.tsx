import { getMessages } from "./actions/guestbook"
import { InvitationClient } from "@/components/invitation-client"

export default async function Page() {
  const messages = await getMessages()
  return <InvitationClient messages={messages} />
}
