import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const user = await currentUser();

    try {
        // check if user already exist
        const useUser = await db.select().from(usersTable)
        //@ts-ignore
            .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));
        // if not then create new user
        if (useUser?.length === 0) {

            const result = await db.insert(usersTable).values({
                //@ts-ignore
                name: user?.fullName,
                email: user?.primaryEmailAddress?.emailAddress,
                credits: 10
                //@ts-ignore
            }).returning({usersTable})
            return NextResponse.json(result);

        }

        return NextResponse.json(useUser[0]);
   
    } catch (e) {
        return NextResponse.json(e);
}
}
