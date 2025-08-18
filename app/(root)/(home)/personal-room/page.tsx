"use client"

import { useUser } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useStreamVideoClient } from "@stream-io/video-react-sdk"
import { toast } from "sonner"

const PersonalRoom = () => {
    const { user } = useUser()
    const videoClient = useStreamVideoClient()
    const router = useRouter()

    const meetingId = user?.id
    const meetingLink = `${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${meetingId}?personal=true`

    const startRoom = async () => {
        if (!videoClient || !meetingId) return

        const newCall = videoClient.call("default", meetingId)
        await newCall.getOrCreate({
            data: { starts_at: new Date().toISOString() },
        })

        router.push(`/meeting/${meetingId}?personal=true`)
    }

    return (
        <section className="flex size-full flex-col gap-10 text-white">
            <h1 className="text-3xl font-bold">Personal Room</h1>

            <div className="flex w-full flex-col gap-8 xl:max-w-[900px]">
                <div>{`${user?.username}'s meeting room`}</div>
                <div>{meetingId}</div>
                <div>{meetingLink}</div>
            </div>

            <div className="flex gap-5">
                <Button className="bg-blue-1" onClick={startRoom}>
                    Start Meeting
                </Button>
                <Button
                    className="bg-dark-3"
                    onClick={() => {
                        navigator.clipboard.writeText(meetingLink)
                        toast("Link Copied")
                    }}
                >
                    Copy Invite Link
                </Button>
            </div>
        </section>
    )
}

export default PersonalRoom
