import React from 'react'
import Image from 'next/image'
import discord from "../../assets/discorLoginDashboard.svg"
import riotId from "../../assets/riotDashboardLogin.svg"
import { Tooltip } from '@chakra-ui/react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react';

const truncateName = (name: string, maxLength: number) => {
    if (name.length <= maxLength) {
        return name; // No truncation needed
    } else {
        return name.substring(0, maxLength) + '...'; // Truncate and add "..."
    }
};

const DashboardNavbar = () => {
    // to get the First letter of the the user's name after login you can use "chartAt[0] to get the first letter and then replace it with ".k"
    const { data: session } = useSession();

    const truncatedName = session?.user?.name
        ? truncateName(session.user.name, 12)
        : '';

    return (
        <div>
            <div className='w-full'>
                <div className="flex justify-end">
                    <div className="flex items-center w-56 h-12 overflow-hidden justify-center userProfileHold">

                        <div className="flex">
                            <p className='userProfileLine w-1'></p>
                            <p className='userProfileLine w-1'></p>
                        </div>

                        <Link href={"/dashboard/Profile"}>
                            <div className="flex items-center gap-4">
                                <p className=' uppercase font-semibold text-white text-sm'>{truncatedName}</p>
                                <div>
                                    {session?.user?.image ? (
                                        <Image
                                            src={session.user.image}
                                            height={100}
                                            width={100}
                                            className='w-10 h-10 rounded-full object-cover'
                                            alt=''
                                        />
                                    ) : (
                                        <img
                                            src="https://thumbs.dreamstime.com/z/default-avatar-profile-vector-user-profile-default-avatar-profile-vector-user-profile-profile-179376714.jpg" // provide a default image source
                                            height={100}
                                            width={100}
                                            className='w-10 h-10 rounded-full object-cover'
                                            alt=''
                                        />
                                    )}
                                </div>
                            </div>
                        </Link>

                    </div>
                </div>

                <div className="flex justify-end">
                    <div className='flex items-center gap-12 w-48 mt-4 justify-center'>
                        <Tooltip hasArrow placement={"bottom"} label='Login with Discord'>
                            <Image src={discord} alt='' className=' cursor-pointer' />
                        </Tooltip>

                        <Tooltip hasArrow placement={"bottom"} label='Login with Riot'>
                            <Image src={riotId} alt='' className=' cursor-pointer w-6' />
                        </Tooltip>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardNavbar